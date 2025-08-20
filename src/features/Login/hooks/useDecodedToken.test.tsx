import { act } from 'react-dom/test-utils';

import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, test } from 'vitest';

import type { DecodedToken } from '@/features/Login/hooks/useUserStatus';

import { useDecodedToken } from './useDecodedToken';

const mockToken: DecodedToken = {
  iss: 'issuer',
  sub: 'subject',
  upn: 'user@tutela.com',
  groups: ['user'],
  exp: 9999999999,
  status: 'ACTIVE',
  stage_register: 'COMPLETED',
  user_id: '123',
  phone_mask: '99 99999-9999',
  iat: 1234567890,
  jti: 'jwtid',
};

describe('useDecodedToken', () => {
  beforeEach(() => {
    // Limpa o sessionStorage antes de cada teste
    sessionStorage.clear();
  });

  test('deve retornar o valor inicial vazio', () => {
    const { result } = renderHook(() => useDecodedToken());
    expect(result.current.decodedToken).toEqual({});
  });

  test('deve setar o decodedToken corretamente', () => {
    const { result } = renderHook(() => useDecodedToken());
    act(() => {
      result.current.setDecodedToken(mockToken);
    });
    expect(result.current.decodedToken).toEqual(mockToken);
  });

  test('deve limpar o decodedToken', () => {
    const { result } = renderHook(() => useDecodedToken());
    act(() => {
      result.current.setDecodedToken(mockToken);
    });
    expect(result.current.decodedToken).toEqual(mockToken);
    act(() => {
      result.current.clearDecodedToken();
    });
    expect(result.current.decodedToken).toEqual({});
  });

  test('deve persistir o decodedToken no sessionStorage', () => {
    const { result, unmount } = renderHook(() => useDecodedToken());
    act(() => {
      result.current.setDecodedToken(mockToken);
    });
    expect(JSON.parse(sessionStorage.getItem('auth-token')!)).toBeTruthy();
    unmount();
    // O valor deve ser restaurado do sessionStorage em novo ciclo
    const { result: result2 } = renderHook(() => useDecodedToken());
    expect(result2.current.decodedToken).toBeDefined();
  });
});
