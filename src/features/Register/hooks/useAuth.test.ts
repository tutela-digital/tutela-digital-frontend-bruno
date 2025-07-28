import { afterEach, describe, expect, test } from 'vitest';

import { act, renderHook } from '@/test/test-utils';

import useAuth from './useAuth';

describe('useAuth', () => {
  // Mock JWT with user_id: "12345"
  const mockToken =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiMTIzNDUifQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

  afterEach(() => {
    // Reset store state after each test
    act(() => {
      useAuth.getState().logout();
    });
  });

  test('deve definir o token e o user_id ao chamar setToken', () => {
    // Arrange
    const { result } = renderHook(() => useAuth());

    // Act
    act(() => {
      result.current.setToken(mockToken);
    });

    // Assert
    expect(result.current.token).toBe(mockToken);
    expect(result.current.user_id).toBe('12345');
  });

  test('deve limpar o token and user_id ao chamar logout', () => {
    // Arrange
    const { result } = renderHook(() => useAuth());
    act(() => {
      result.current.setToken(mockToken);
    });

    // Act
    act(() => {
      result.current.logout();
    });

    // Assert
    expect(result.current.token).toBeUndefined();
    expect(result.current.user_id).toBeUndefined();
  });

  test('deve iniciar com token e user_id indefinidos', () => {
    // Arrange
    const { result } = renderHook(() => useAuth());

    // Assert
    expect(result.current.token).toBeUndefined();
    expect(result.current.user_id).toBeUndefined();
  });
});
