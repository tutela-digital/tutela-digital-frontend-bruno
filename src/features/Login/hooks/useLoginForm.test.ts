import { act, renderHook } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';

import { useLoginForm } from './useLoginForm';

describe('useLoginForm', () => {
  test('deve inicializar com email vazio', () => {
    const { result } = renderHook(() => useLoginForm({ onSuccess: vi.fn() }));
    expect(result.current.email).toBe('');
  });

  test('deve validar email obrigatório', async () => {
    const { result } = renderHook(() => useLoginForm({ onSuccess: vi.fn() }));

    await act(async () => {
      await result.current.handleSubmit(result.current.onSubmit)();
    });

    expect(result.current.errors.email?.message).toBe('Email é obrigatório');
  });

  test('deve validar formato de email inválido', async () => {
    const { result } = renderHook(() => useLoginForm({ onSuccess: vi.fn() }));

    await act(async () => {
      result.current.register('email').onChange({
        target: { name: 'email', value: 'invalid-email' },
      } as React.ChangeEvent<HTMLInputElement>);
      await result.current.handleSubmit(result.current.onSubmit)();
    });

    expect(result.current.errors.email?.message).toBe('Email inválido');
  });

  test('deve chamar onSuccess com dados válidos', async () => {
    const onSuccessMock = vi.fn();
    const { result } = renderHook(() =>
      useLoginForm({ onSuccess: onSuccessMock })
    );

    await act(async () => {
      result.current.register('email').onChange({
        target: { name: 'email', value: 'test@example.com' },
      } as React.ChangeEvent<HTMLInputElement>);
      await result.current.handleSubmit(result.current.onSubmit)();
    });

    expect(onSuccessMock).toHaveBeenCalledWith({ email: 'test@example.com' });
    expect(result.current.errors.email).toBeUndefined();
  });

  test('deve atualizar o valor do email ao digitar', async () => {
    const { result } = renderHook(() => useLoginForm({ onSuccess: vi.fn() }));

    await act(async () => {
      result.current.register('email').onChange({
        target: { name: 'email', value: 'new@example.com' },
      } as React.ChangeEvent<HTMLInputElement>);
    });

    expect(result.current.email).toBe('new@example.com');
  });
});
