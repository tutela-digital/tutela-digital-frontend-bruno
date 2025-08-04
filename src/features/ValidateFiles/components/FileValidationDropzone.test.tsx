import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import * as fileValidationUploadHook from '../hooks/useFileValidationUpload';

import { FileValidationDropzone } from './FileValidationDropzone';

vi.mock('../hooks/useFileValidationUpload');

describe('FileValidationDropzone', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(fileValidationUploadHook.useFileValidationUpload).mockReturnValue(
      {
        files: [],
        isUploading: false,
        handleDrop: vi.fn(),
        removeFile: vi.fn(),
        uploadFiles: vi.fn(),
        isComplete: false,
        response: null,
        formatFileSize: (bytes: number) => `${bytes} bytes`,
        isCaptchaVerified: false,
        handleCaptchaChange: vi.fn(),
      }
    );
  });

  test('deve renderizar header e mensagem inicial', () => {
    render(<FileValidationDropzone />);
    expect(screen.getByText(/arquivos selecionados/i)).toBeInTheDocument();
    expect(screen.getByText(/0\/2 arquivos selecionados/i)).toBeInTheDocument();
    expect(
      screen.getByText(/arraste e solte os arquivos aqui/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/tamanho máximo total: 80mb/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /selecionar arquivos/i })
    ).toBeInTheDocument();
  });

  test('deve desabilitar botão de selecionar arquivos quando isUploading ou isComplete', () => {
    vi.mocked(fileValidationUploadHook.useFileValidationUpload).mockReturnValue(
      {
        files: [],
        isUploading: true,
        handleDrop: vi.fn(),
        removeFile: vi.fn(),
        uploadFiles: vi.fn(),
        isComplete: false,
        response: null,
        formatFileSize: (bytes: number) => `${bytes} bytes`,
        isCaptchaVerified: false,
        handleCaptchaChange: vi.fn(),
      }
    );
    render(<FileValidationDropzone />);
    expect(
      screen.getByRole('button', { name: /selecionar arquivos/i })
    ).toBeDisabled();
  });

  test('deve exibir FileList e botão de validação quando arquivos presentes', () => {
    vi.mocked(fileValidationUploadHook.useFileValidationUpload).mockReturnValue(
      {
        files: [new File(['a'], 'file1.txt'), new File(['b'], 'file2.sign')],
        isUploading: false,
        handleDrop: vi.fn(),
        removeFile: vi.fn(),
        uploadFiles: vi.fn(),
        isComplete: true,
        response: null,
        formatFileSize: (bytes: number) => `${bytes} bytes`,
        isCaptchaVerified: true,
        handleCaptchaChange: vi.fn(),
      }
    );
    render(<FileValidationDropzone />);
    expect(screen.getByText(/file1.txt/i)).toBeInTheDocument();
    expect(screen.getByText(/file2.sign/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /validar arquivos/i })
    ).toBeInTheDocument();
  });

  test('deve desabilitar botão de validação se não estiver completo ou captcha não verificado', () => {
    vi.mocked(fileValidationUploadHook.useFileValidationUpload).mockReturnValue(
      {
        files: [new File(['a'], 'file1.txt'), new File(['b'], 'file2.sign')],
        isUploading: false,
        handleDrop: vi.fn(),
        removeFile: vi.fn(),
        uploadFiles: vi.fn(),
        isComplete: true,
        response: null,
        formatFileSize: (bytes: number) => `${bytes} bytes`,
        isCaptchaVerified: false,
        handleCaptchaChange: vi.fn(),
      }
    );
    render(<FileValidationDropzone />);
    // O botão deve mostrar "Complete a verificação" quando captcha não verificado
    expect(
      screen.getByRole('button', { name: /complete a verificação/i })
    ).toBeDisabled();
  });

  test('deve exibir ValidationResponse quando response presente', () => {
    vi.mocked(fileValidationUploadHook.useFileValidationUpload).mockReturnValue(
      {
        files: [new File(['a'], 'file1.txt'), new File(['b'], 'file2.sign')],
        isUploading: false,
        handleDrop: vi.fn(),
        removeFile: vi.fn(),
        uploadFiles: vi.fn(),
        isComplete: true,
        response: { valid: true },
        formatFileSize: (bytes: number) => `${bytes} bytes`,
        isCaptchaVerified: true,
        handleCaptchaChange: vi.fn(),
      }
    );
    render(<FileValidationDropzone />);
    // O texto renderizado pelo ValidationResponse para response.valid: true
    expect(
      screen.getByText(
        /documento válido: a assinatura digital deste documento é válida\./i
      )
    ).toBeInTheDocument();
  });
});
