import { describe, expect, test } from 'vitest';

import { formatFileSize } from './fileUtils';

describe('formatFileSize', () => {
  test('deve retornar "0 Bytes" para 0', () => {
    expect(formatFileSize(0)).toBe('0 Bytes');
  });

  test('deve formatar bytes corretamente', () => {
    expect(formatFileSize(512)).toBe('512 Bytes');
    expect(formatFileSize(1024)).toBe('1 KB');
    expect(formatFileSize(1536)).toBe('1.5 KB');
    expect(formatFileSize(1048576)).toBe('1 MB');
    expect(formatFileSize(1073741824)).toBe('1 GB');
  });

  test('deve arredondar para duas casas decimais', () => {
    expect(formatFileSize(1234567)).toBe('1.18 MB');
    expect(formatFileSize(123)).toBe('123 Bytes');
  });
});
