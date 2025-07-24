import { afterEach, describe, expect, test } from 'vitest';

import { act, renderHook } from '@/test/test-utils';

import useModalRegister from './useModalRegister';

describe('useModalRegister', () => {
  afterEach(() => {
    // Reset store state after each test
    act(() => {
      useModalRegister.getState().closeModal();
    });
  });

  test('deve iniciar com o modal fechado', () => {
    // Arrange
    const { result } = renderHook(() => useModalRegister());

    // Assert
    expect(result.current.isOpen).toBe(false);
  });

  test('deve abrir o modal ao chamar openModal', () => {
    // Arrange
    const { result } = renderHook(() => useModalRegister());

    // Act
    act(() => {
      result.current.openModal();
    });

    // Assert
    expect(result.current.isOpen).toBe(true);
  });

  test('deve fechar o modal ao chamar closeModal', () => {
    // Arrange
    const { result } = renderHook(() => useModalRegister());
    act(() => {
      result.current.openModal(); // First, open the modal
    });

    // Act
    act(() => {
      result.current.closeModal();
    });

    // Assert
    expect(result.current.isOpen).toBe(false);
  });
});
