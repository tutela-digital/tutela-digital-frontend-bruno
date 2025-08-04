import { act, renderHook } from '@testing-library/react';
import { describe, expect, test } from 'vitest';

import { useFileValidationUpload } from './useFileValidationUpload';

describe('useFileValidationUpload', () => {
  test('deve inicializar com estado padrão', () => {
    const { result } = renderHook(() => useFileValidationUpload());
    expect(result.current.files).toEqual([]);
    expect(result.current.isUploading).toBe(false);
    expect(result.current.response).toBeNull();
    expect(result.current.isCaptchaVerified).toBe(false);
    expect(result.current.isComplete).toBe(false);
  });

  test('deve adicionar arquivos ao fazer drop', () => {
    const { result } = renderHook(() => useFileValidationUpload());
    const file1 = new File(['a'], 'doc1.txt');
    act(() => {
      result.current.handleDrop([file1]);
    });
    expect(result.current.files).toHaveLength(1);
    expect(result.current.files[0].name).toBe('doc1.txt');
  });

  test('deve remover arquivo pelo índice', () => {
    const { result } = renderHook(() => useFileValidationUpload());
    const file1 = new File(['a'], 'doc1.txt');
    const file2 = new File(['b'], 'doc2.sign');
    act(() => {
      result.current.handleDrop([file1, file2]);
    });
    act(() => {
      result.current.removeFile(0);
    });
    expect(result.current.files).toHaveLength(1);
    expect(result.current.files[0].name).toBe('doc2.sign');
  });

  test('deve marcar captcha como verificado', () => {
    const { result } = renderHook(() => useFileValidationUpload());
    act(() => {
      result.current.handleCaptchaChange('token');
    });
    expect(result.current.isCaptchaVerified).toBe(true);
  });

  test('deve formatar tamanho do arquivo', () => {
    const { result } = renderHook(() => useFileValidationUpload());
    expect(result.current.formatFileSize(1024)).toMatch(/bytes|KB|MB/i);
  });

  test('deve impedir arquivos duplicados', () => {
    const { result } = renderHook(() => useFileValidationUpload());
    const file1 = new File(['a'], 'doc1.txt');
    const file2 = new File(['a'], 'doc1.txt');
    act(() => {
      result.current.handleDrop([file1]);
    });
    act(() => {
      result.current.handleDrop([file2]);
    });
    // Não deve adicionar arquivo duplicado
    expect(result.current.files).toHaveLength(1);
  });

  test('deve impedir arquivos sem extensão .sign', () => {
    const { result } = renderHook(() => useFileValidationUpload());
    const file1 = new File(['a'], 'doc1.txt');
    const file2 = new File(['b'], 'doc2.pdf');
    act(() => {
      result.current.handleDrop([file1, file2]);
    });
    // Não deve adicionar arquivos sem .sign
    expect(result.current.files).toHaveLength(0);
  });

  test('deve impedir arquivos acima de 80MB', () => {
    const { result } = renderHook(() => useFileValidationUpload());
    const bigFile = new File([new ArrayBuffer(81 * 1024 * 1024)], 'big.sign');
    act(() => {
      result.current.handleDrop([bigFile]);
    });
    expect(result.current.files).toHaveLength(0);
  });

  test('isComplete deve ser true quando houver 2 arquivos', () => {
    const { result } = renderHook(() => useFileValidationUpload());
    const file1 = new File(['a'], 'doc1.txt');
    const file2 = new File(['b'], 'doc2.sign');
    act(() => {
      result.current.handleDrop([file1, file2]);
    });
    expect(result.current.isComplete).toBe(true);
  });
});
