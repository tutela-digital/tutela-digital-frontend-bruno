import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import Dropzone from './Dropzone';

// Mocks dos hooks e componentes filhos
const useFileUploadMock: {
  uploadFiles: () => void;
  selectedTags: string[];
  setSelectedTags: () => void;
  isLoading: { isPendingUpload: boolean; isSignLoading: boolean };
  uploadProgress: number;
} = {
  uploadFiles: vi.fn(),
  selectedTags: [],
  setSelectedTags: vi.fn(),
  isLoading: { isPendingUpload: false, isSignLoading: false },
  uploadProgress: 0,
};
vi.mock('../hooks/useFileUpload', () => ({
  useFileUpload: () => useFileUploadMock,
}));
vi.mock('../hooks/useGetTagsByUser', () => ({
  default: () => ({ data: { tags: [] }, isPending: false }),
}));
vi.mock('@/features/Register/hooks/useAuth', () => ({
  default: () => ({ user_id: 'mock-user' }),
}));
vi.mock('@/shared/hooks/usePreventRefresh', () => ({
  usePreventRefresh: vi.fn(),
}));

// Mock dos componentes filhos
vi.mock('./CertificateSelect', () => ({
  CertificateSelect: (props: {
    onSelectCertificate: (cert: string) => void;
    selectedCertificate: unknown;
  }) => (
    <button onClick={() => props.onSelectCertificate('cert')}>
      Selecionar Certificado
    </button>
  ),
}));
vi.mock('./Tag', () => ({
  default: (props: { setSelectedTags: (tags: string[]) => void }) => (
    <button onClick={() => props.setSelectedTags(['tag'])}>
      Selecionar Tag
    </button>
  ),
}));
// Removido mock duplicado de DropzoneContent
vi.mock('./DropzoneContent', () => ({
  default: () => <div data-testid="dropzone-content">DropzoneContent</div>,
  DropzoneContent: () => (
    <div data-testid="dropzone-content">DropzoneContent</div>
  ),
}));

// Removido bloco duplicado de describe e beforeEach
describe('Dropzone', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useFileUploadMock.selectedTags = [];
    useFileUploadMock.isLoading = {
      isPendingUpload: false,
      isSignLoading: false,
    };
    useFileUploadMock.uploadProgress = 0;
  });

  test('deve renderizar título e CertificateSelect', () => {
    render(<Dropzone />);
    expect(
      screen.getByText(/upload de arquivos digitais/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /selecionar certificado/i })
    ).toBeInTheDocument();
  });

  test('deve exibir Tag após selecionar certificado', async () => {
    render(<Dropzone />);
    const user = userEvent.setup();
    await user.click(
      screen.getByRole('button', { name: /selecionar certificado/i })
    );
    expect(
      screen.getByRole('button', { name: /selecionar tag/i })
    ).toBeInTheDocument();
  });

  test('deve exibir DropzoneContent após selecionar tag', async () => {
    // Simula seleção de tag após clique
    useFileUploadMock.selectedTags = ['tag'];
    render(<Dropzone />);
    const user = userEvent.setup();
    await user.click(
      screen.getByRole('button', { name: /selecionar certificado/i })
    );
    await user.click(screen.getByRole('button', { name: /selecionar tag/i }));
    // Força re-render para refletir o novo estado do mock
    render(<Dropzone />);
    expect(screen.getByTestId('dropzone-content')).toBeInTheDocument();
    expect(screen.getByText(/3° passo/i)).toBeInTheDocument();
  });

  test('deve exibir loading quando isLoadingActive for true', () => {
    useFileUploadMock.isLoading = {
      isPendingUpload: true,
      isSignLoading: false,
    };
    useFileUploadMock.uploadProgress = 50;
    render(<Dropzone />);
    expect(screen.getByText(/fazendo upload do arquivo/i)).toBeInTheDocument();
    // Deve haver dois elementos com role="progressbar": spinner e barra
    const progressbars = screen.getAllByRole('progressbar');
    expect(progressbars.length).toBeGreaterThanOrEqual(2);
  });
});
