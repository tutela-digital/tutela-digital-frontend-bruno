import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { FileList } from './FileList';

function createFile(name: string, size: number): File {
  // Cria um arquivo com o tamanho correto usando ArrayBuffer
  return new File([new Uint8Array(size)], name, {
    type: 'text/plain',
    lastModified: Date.now(),
  });
}

describe('FileList', () => {
  const formatFileSize = (bytes: number) => `${bytes} bytes`;
  let onRemove: (index: number) => void;

  beforeEach(() => {
    vi.clearAllMocks();
    onRemove = vi.fn();
  });

  test('deve exibir arquivos com nome e tamanho formatado', () => {
    const files = [createFile('doc1.txt', 1234), createFile('doc2.pdf', 5678)];
    render(
      <FileList
        files={files}
        isUploading={false}
        onRemove={onRemove}
        formatFileSize={formatFileSize}
      />
    );
    expect(screen.getByText(/doc1.txt/i)).toBeInTheDocument();
    expect(screen.getByText(/1234 bytes/i)).toBeInTheDocument();
    expect(screen.getByText(/doc2.pdf/i)).toBeInTheDocument();
    expect(screen.getByText(/5678 bytes/i)).toBeInTheDocument();
  });

  test('deve chamar onRemove ao clicar no botão de remover', async () => {
    const user = userEvent.setup();
    const files = [createFile('doc1.txt', 1234)];
    render(
      <FileList
        files={files}
        isUploading={false}
        onRemove={onRemove}
        formatFileSize={formatFileSize}
      />
    );
    const removeButton = screen.getByRole('button', { name: '' }); // PrimeReact Button não tem texto, busca por role
    await user.click(removeButton);
    expect(onRemove).toHaveBeenCalledWith(0);
  });

  test('deve desabilitar botão de remover quando isUploading=true', () => {
    const files = [createFile('doc1.txt', 1234)];
    render(
      <FileList
        files={files}
        isUploading={true}
        onRemove={onRemove}
        formatFileSize={formatFileSize}
      />
    );
    const removeButton = screen.getByRole('button', { name: '' });
    expect(removeButton).toBeDisabled();
  });

  test('deve exibir header "Arquivos Selecionados"', () => {
    render(
      <FileList
        files={[]}
        isUploading={false}
        onRemove={onRemove}
        formatFileSize={formatFileSize}
      />
    );
    expect(screen.getByText(/arquivos selecionados/i)).toBeInTheDocument();
  });
});
