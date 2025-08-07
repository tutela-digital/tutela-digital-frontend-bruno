import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { FileResponse } from '../hooks/useGetFilesByUser';

import { FileDetailsPopover } from './FileDetailsPopover';

// Mocks PrimeReact components
vi.mock('primereact/button', () => ({
  Button: ({
    label,
    ...props
  }: { label: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) => (
    <button {...props}>{label}</button>
  ),
}));
vi.mock('primereact/overlaypanel', () => ({
  OverlayPanel: vi
    .fn()
    .mockImplementation(({ children }: { children: React.ReactNode }) => (
      <div data-testid="overlay">{children}</div>
    )),
}));
vi.mock('primereact/scrollpanel', () => ({
  ScrollPanel: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="scrollpanel">{children}</div>
  ),
}));

// Mock FileDetailsContent and DownloadButton
vi.mock('./FileDetailsContent', () => ({
  FileDetailsContent: ({ fileId }: { fileId: string }) => (
    <div data-testid="file-details-content">FileDetailsContent {fileId}</div>
  ),
}));
vi.mock('./DownloadButton', () => ({
  DownloadButton: ({
    onDownload,
    isPending,
  }: {
    onDownload: () => void;
    isPending: boolean;
  }) => (
    <button
      data-testid="download-btn"
      disabled={isPending}
      onClick={onDownload}
    >
      Download
    </button>
  ),
}));

// Mock useRequestDownload
const mutateMock = vi.fn();
vi.mock('../hooks/useRequestDownload', () => ({
  default: () => ({ mutate: mutateMock, isPending: false }),
}));

// Mock getStatusText
vi.mock('../utils/fileHelpers', () => ({
  getStatusText: (status: string) =>
    status === 'PROCESSED' ? 'Relatório gerado' : 'Outro',
}));

const mockFile: FileResponse = {
  id: 'file-1234567890',
  name: 'arquivo.txt',
  size: 2048,
  status: 'PROCESSED',
  created_at: '2025-08-07T12:00:00Z',
  updated_at: '2025-08-07T12:00:00Z',
  extension: 'txt',
  pre_signed_url: '',
  user_id: 'user-1',
  tags: [],
};

describe('FileDetailsPopover', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve renderizar o botão e abrir o overlay ao clicar', async () => {
    const user = userEvent.setup();
    render(<FileDetailsPopover arquivo={mockFile} />);
    const btn = screen.getByRole('button', { name: /ver detalhes/i });
    expect(btn).toBeInTheDocument();
    await user.click(btn);
    // O overlay é sempre renderizado no mock
    expect(screen.getByTestId('overlay')).toBeInTheDocument();
    expect(screen.getByTestId('file-details-content')).toHaveTextContent(
      'FileDetailsContent 1234567890'
    );
  });

  test('deve renderizar o botão de download quando status for PROCESSED', () => {
    render(<FileDetailsPopover arquivo={mockFile} />);
    expect(screen.getByTestId('download-btn')).toBeInTheDocument();
    expect(screen.getByTestId('download-btn')).not.toBeDisabled();
  });

  test('deve chamar requestDownload ao clicar no botão de download', async () => {
    const user = userEvent.setup();
    render(<FileDetailsPopover arquivo={mockFile} />);
    const downloadBtn = screen.getByTestId('download-btn');
    await user.click(downloadBtn);
    expect(mutateMock).toHaveBeenCalledWith('file-1234567890');
  });

  test('não deve renderizar DownloadButton se status não for PROCESSED', () => {
    render(<FileDetailsPopover arquivo={{ ...mockFile, status: 'CREATED' }} />);
    expect(screen.queryByTestId('download-btn')).not.toBeInTheDocument();
  });
});
