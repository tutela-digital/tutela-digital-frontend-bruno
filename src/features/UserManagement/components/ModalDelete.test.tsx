import NiceModal from '@ebay/nice-modal-react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { showModalDelete } from './ModalDelete';

describe('ModalDelete', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('showModalDelete deve chamar NiceModal.show com dados do usuário', () => {
    // Arrange
    const mockUser = { id: 1, name: 'João Silva', email: 'joao@teste.com' };
    const showSpy = vi.spyOn(NiceModal, 'show').mockResolvedValue(undefined);

    // Act
    showModalDelete(mockUser);

    // Assert
    expect(showSpy).toHaveBeenCalledWith(expect.any(Function), {
      user: mockUser,
    });
  });

  test('showModalDelete deve funcionar sem parâmetros', () => {
    // Arrange
    const showSpy = vi.spyOn(NiceModal, 'show').mockResolvedValue(undefined);

    // Act
    showModalDelete();

    // Assert
    expect(showSpy).toHaveBeenCalledWith(expect.any(Function), {
      user: undefined,
    });
  });

  test('showModalDelete deve retornar promise', () => {
    // Arrange
    vi.spyOn(NiceModal, 'show').mockResolvedValue(undefined);

    // Act
    const result = showModalDelete();

    // Assert
    expect(result).toBeInstanceOf(Promise);
  });
});
