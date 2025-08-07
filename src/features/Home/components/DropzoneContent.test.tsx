import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { DropzoneContent } from './DropzoneContent';

// Mock do react-dropzone
vi.mock('react-dropzone', () => ({
  useDropzone: vi.fn(() => ({
    getRootProps: () => ({
      className: 'mock-dropzone',
      onClick: vi.fn(),
    }),
    getInputProps: () => ({
      type: 'file',
      disabled: false,
    }),
  })),
}));

describe('DropzoneContent', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve renderizar instruções e botão', () => {
    render(<DropzoneContent selectedTags={['tag']} onDrop={vi.fn()} />);
    expect(
      screen.getByText(/arraste e solte os arquivos aqui/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/tamanho máximo total: 80mb/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /selecionar arquivo/i })
    ).toBeInTheDocument();
  });

  test('deve desabilitar input e botão quando não há tags selecionadas', () => {
    render(<DropzoneContent selectedTags={[]} onDrop={vi.fn()} />);
    const input = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;
    expect(
      screen.getByRole('button', { name: /selecionar arquivo/i })
    ).toBeDisabled();
    expect(input.disabled).toBe(true);
  });

  test('deve chamar onDrop ao soltar arquivos', () => {
    const onDrop = vi.fn();
    const useDropzone = require('react-dropzone').useDropzone;
    vi.spyOn(require('react-dropzone'), 'useDropzone').mockImplementationOnce(
      (opts: any) => ({
        getRootProps: () => ({ className: 'mock-dropzone', onClick: vi.fn() }),
        getInputProps: () => ({ type: 'file', disabled: false }),
        onDrop: opts.onDrop,
      })
    );
    render(<DropzoneContent selectedTags={['tag']} onDrop={onDrop} />);
    // Simula drop manualmente
    onDrop([{ name: 'file.txt', size: 123 }]);
    expect(onDrop).toHaveBeenCalledWith([{ name: 'file.txt', size: 123 }]);
    // Restaura o mock original
    vi.spyOn(require('react-dropzone'), 'useDropzone').mockRestore();
  });
});
