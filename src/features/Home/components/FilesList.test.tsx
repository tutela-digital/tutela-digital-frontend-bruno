import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { FileResponse } from '../hooks/useGetFilesByUser';

import FilesList from './FilesList';

// Mocks PrimeReact components
vi.mock('primereact/panel', () => ({
  Panel: ({
    children,
    headerTemplate,
    footer,
    className,
  }: {
    children: React.ReactNode;
    headerTemplate: React.ReactNode;
    footer: React.ReactNode;
    className?: string;
  }) => (
    <div className={className}>
      <div data-testid="header">{headerTemplate}</div>
      {children}
      <div data-testid="footer">{footer}</div>
    </div>
  ),
}));
vi.mock('primereact/progressspinner', () => ({
  ProgressSpinner: () => <div data-testid="spinner">Carregando...</div>,
}));
vi.mock('primereact/dropdown', () => ({
  Dropdown: ({
    value,
    onChange,
    options,
    className,
  }: {
    value: string;
    onChange: (e: { value: string }) => void;
    options: { label: string; value: string }[];
    className?: string;
  }) => (
    <select
      data-testid="dropdown"
      value={value}
      onChange={e => onChange && onChange({ value: e.target.value })}
      className={className}
    >
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  ),
}));
vi.mock('primereact/paginator', () => ({
  Paginator: ({
    onPageChange,
  }: {
    onPageChange: (e: { page: number }) => void;
  }) => (
    <button data-testid="paginator" onClick={() => onPageChange({ page: 1 })}>
      Paginar
    </button>
  ),
}));

// Mocks internos
vi.mock('./FileCard', () => ({
  __esModule: true,
  default: ({ file }: { file: FileResponse }) => (
    <div data-testid="file-card">{file.name}</div>
  ),
}));

// Mocks de hooks
const setSortByFilter = vi.fn();
const setPageNumberFilter = vi.fn();
vi.mock('@/features/Home/hooks/useFilesFilters', () => ({
  __esModule: true,
  default: () => ({
    sortBy: 'id',
    setSortByFilter,
    pageNumber: 1,
    setPageNumberFilter,
  }),
}));

vi.mock('@/features/Home/hooks/useGetFilesByUser', () => ({
  __esModule: true,
  default: () => ({ data: { totalPages: 2 } }),
}));

const files: FileResponse[] = [
  {
    id: '1',
    name: 'Arquivo 1',
    size: 1000,
    status: 'PROCESSED',
    created_at: '2025-08-07T12:00:00Z',
    updated_at: '2025-08-07T12:00:00Z',
    extension: 'txt',
    pre_signed_url: '',
    user_id: 'user-1',
    tags: [],
  },
  {
    id: '2',
    name: 'Arquivo 2',
    size: 2000,
    status: 'CREATED',
    created_at: '2025-08-07T12:00:00Z',
    updated_at: '2025-08-07T12:00:00Z',
    extension: 'pdf',
    pre_signed_url: '',
    user_id: 'user-1',
    tags: [],
  },
];

describe('FilesList', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve exibir o spinner quando isLoading for true', () => {
    render(<FilesList files={[]} isLoading={true} />);
    expect(screen.getByTestId('spinner')).toBeInTheDocument();
  });

  test('deve renderizar a lista de arquivos quando não estiver carregando', () => {
    render(<FilesList files={files} isLoading={false} />);
    expect(screen.getAllByTestId('file-card')).toHaveLength(2);
    expect(screen.getByText('Arquivo 1')).toBeInTheDocument();
    expect(screen.getByText('Arquivo 2')).toBeInTheDocument();
  });

  test('deve renderizar o header e o footer', () => {
    render(<FilesList files={files} isLoading={false} />);
    expect(screen.getByTestId('header')).toBeInTheDocument();
    expect(screen.getByTestId('footer')).toBeInTheDocument();
    expect(screen.getByText('Meus Arquivos')).toBeInTheDocument();
  });

  test('deve chamar setSortByFilter ao selecionar opção no filtro', async () => {
    const user = userEvent.setup();
    render(<FilesList files={files} isLoading={false} />);
    const dropdown = screen.getByTestId('dropdown');
    await user.selectOptions(dropdown, 'name');
    expect(setSortByFilter).toHaveBeenCalledWith('name');
  });

  test('deve chamar setPageNumberFilter ao clicar no paginator', async () => {
    const user = userEvent.setup();
    render(<FilesList files={files} isLoading={false} />);
    const paginator = screen.getByTestId('paginator');
    await user.click(paginator);
    expect(setPageNumberFilter).toHaveBeenCalledWith(2);
  });
});
