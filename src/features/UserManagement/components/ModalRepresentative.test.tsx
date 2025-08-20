import NiceModal from '@ebay/nice-modal-react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { showModalRepresentative } from './ModalRepresentative';

// Mock dos hooks necessários
vi.mock('../hooks/useUsers', () => ({
  __esModule: true,
  default: () => ({
    createUser: vi.fn(),
    creatingUser: false,
  }),
}));

vi.mock('./ModalTerms', () => ({
  __esModule: true,
  showModalTerms: vi.fn().mockResolvedValue(true),
}));

describe('ModalRepresentative', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('showModalRepresentative deve chamar NiceModal.show sem parâmetros', () => {
    // Arrange
    const showSpy = vi.spyOn(NiceModal, 'show').mockResolvedValue(undefined);

    // Act
    showModalRepresentative();

    // Assert
    expect(showSpy).toHaveBeenCalledWith(expect.any(Function), {
      user: undefined,
    });
  });

  test('showModalRepresentative deve chamar NiceModal.show com dados do usuário', () => {
    // Arrange
    const mockUser = {
      name: 'João Silva',
      cpf_cnpj: '123.456.789-00',
      email: 'joao@teste.com',
      phone: '(11) 9 9999-9999',
      birth_date: '01/01/1990',
    };
    const showSpy = vi.spyOn(NiceModal, 'show').mockResolvedValue(undefined);

    // Act
    showModalRepresentative(mockUser);

    // Assert
    expect(showSpy).toHaveBeenCalledWith(expect.any(Function), {
      user: mockUser,
    });
  });

  test('showModalRepresentative deve retornar promise', () => {
    // Arrange
    vi.spyOn(NiceModal, 'show').mockResolvedValue(undefined);

    // Act
    const result = showModalRepresentative();

    // Assert
    expect(result).toBeInstanceOf(Promise);
  });
});
