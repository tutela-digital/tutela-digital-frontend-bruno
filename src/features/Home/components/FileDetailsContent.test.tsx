import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { FileResponse } from '../hooks/useGetFilesByUser';

import { FileDetailsContent } from './FileDetailsContent';

vi.mock('primereact/divider', () => ({
  Divider: () => <hr data-testid="divider" />,
}));
vi.mock('primereact/tag', () => ({
  Tag: ({ children }: { children: string }) => (
    <span data-testid="tag">{children}</span>
  ),
}));
vi.mock('../utils/fileHelpers', () => ({
  formatFileSize: (size: number) => `${size} bytes`,
  getStatusText: (status: string) => `Status: ${status}`,
}));

const mockFile: FileResponse = {
  id: 'file-1',
  name: 'arquivo.txt',
  size: 2048,
  status: 'PROCESSED',
  created_at: '2025-08-07T12:00:00Z',
  updated_at: '2025-08-07T12:00:00Z',
  extension: 'txt',
  pre_signed_url: '',
  user_id: 'user-1',
  tags: [
    { id: 'tag-1', name: 'Importante', color: 'red', user_id: 'user-1' },
    { id: 'tag-2', name: 'Pessoal', color: 'blue', user_id: 'user-1' },
  ],
};

describe('FileDetailsContent', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve renderizar todos os detalhes do arquivo', () => {
    render(
      <FileDetailsContent
        file={mockFile}
        fileId={mockFile.id}
        formattedDate="07/08/2025"
      />
    );
    expect(
      screen.getByText(/detalhes do arquivo - file-1/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/nome:/i)).toBeInTheDocument();
    expect(screen.getByText('arquivo.txt')).toBeInTheDocument();
    expect(screen.getByText(/tamanho:/i)).toBeInTheDocument();
    expect(screen.getByText('2048 bytes')).toBeInTheDocument();
    // Há dois elementos com 'Status:': o label e o valor formatado
    const statusElements = screen.getAllByText(/status:/i);
    expect(statusElements.length).toBeGreaterThanOrEqual(2);
    // O valor formatado deve ser 'Status: PROCESSED' e ter a classe de destaque
    expect(
      screen.getByText('Status: PROCESSED', {
        selector: 'span.font-bold.text-blue-600',
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/criado em:/i)).toBeInTheDocument();
    expect(screen.getByText('07/08/2025')).toBeInTheDocument();
  });

  test('deve renderizar todas as tags', () => {
    render(
      <FileDetailsContent
        file={mockFile}
        fileId={mockFile.id}
        formattedDate="07/08/2025"
      />
    );
    expect(screen.getByText(/categorias:/i)).toBeInTheDocument();
    expect(screen.getByText('Importante')).toBeInTheDocument();
    expect(screen.getByText('Pessoal')).toBeInTheDocument();
    expect(screen.getAllByTestId('tag')).toHaveLength(2);
  });
});
