/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook } from '@testing-library/react';
import { AxiosError, AxiosResponse } from 'axios';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import userApi from '../../../services/userApi';
import { render } from '../../../test/test-utils';

import useUsers from './useUsers';

import '@testing-library/jest-dom';

vi.mock('@/services/userApi');
vi.mock('@/shared/hooks/use-toast');
vi.mock('@/features/Login/hooks/useDecodedToken', () => ({
  useDecodedToken: () => ({ decodedToken: { user_id: '123' } }),
}));
vi.mock('@/features/Register/hooks/useBrowser', () => ({
  default: () => ({
    browserInfo: {
      browser: 'Chrome',
      os: 'Windows',
      latitude: 1,
      longitude: 2,
    },
  }),
}));

const mockToast = vi.fn();
vi.mock('@/shared/hooks/use-toast', () => ({
  useToast: () => ({ toast: mockToast }),
}));

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
      mutations: {
        retry: false,
      },
    },
  });
  return React.createElement(
    QueryClientProvider,
    { client: queryClient },
    children
  );
};

describe('useUsers', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve listar usuários', async () => {
    const mockUsers = [
      {
        name: 'João',
        cpf_cnpj: '123',
        email: 'j@t.com',
        phone: '999',
        birth_date: '2000-01-01',
      },
    ];
    vi.spyOn(userApi, 'get').mockResolvedValue({ data: mockUsers });

    function TestComponent() {
      const { users } = useUsers();
      return <div>{users?.[0]?.name}</div>;
    }

    const { findByText } = render(<TestComponent />, { withQueryClient: true });
    expect(await findByText(/joão/i)).toBeInTheDocument();
  });

  test('deve criar usuário com sucesso', async () => {
    vi.spyOn(userApi, 'post').mockResolvedValue({
      data: {
        name: 'Maria',
        cpf_cnpj: '456',
        email: 'm@t.com',
        phone: '888',
        birth_date: '1990-01-01',
      },
    });
    const { result } = renderHook(() => useUsers(), { wrapper: Wrapper });
    await act(async () => {
      await result.current.createUser({
        name: 'Maria',
        cpf_cnpj: '456',
        email: 'm@t.com',
        phone: '888',
        birth_date: '1990-01-01',
      });
    });
    expect(mockToast).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Usuário criado com sucesso',
        variant: 'success',
      })
    );
  });

  test('deve mostrar erro de usuário já existente (409)', async () => {
    const error = new AxiosError(
      'Usuário já existe',
      '',
      undefined,
      undefined,
      { status: 409 } as AxiosResponse | undefined
    );
    (userApi.post as any).mockRejectedValue(error);
    const { result } = renderHook(() => useUsers(), { wrapper: Wrapper });
    await act(async () => {
      await result.current.createUser({
        name: 'Maria',
        cpf_cnpj: '456',
        email: 'm@t.com',
        phone: '888',
        birth_date: '1990-01-01',
      });
    });
    expect(mockToast).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Usuário já existe' })
    );
  });

  test('deve mostrar erro genérico ao criar usuário', async () => {
    vi.spyOn(userApi, 'post').mockRejectedValue(new Error('Erro desconhecido'));
    const { result } = renderHook(() => useUsers(), { wrapper: Wrapper });
    await act(async () => {
      await result.current.createUser({
        name: 'Maria',
        cpf_cnpj: '456',
        email: 'm@t.com',
        phone: '888',
        birth_date: '1990-01-01',
      });
    });
    expect(mockToast).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Erro ao criar usuário' })
    );
  });
});
