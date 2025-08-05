import {
  FieldError,
  FieldPath,
  UseFormHandleSubmit,
  UseFormRegisterReturn,
} from 'react-hook-form';

import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { showModalRegister } from '@/features/Register/components/ModalRegister';
import { render, screen } from '@/test/test-utils';

import { LoginFormData, useLoginForm } from '../hooks/useLoginForm';

import { LoginForm } from './LoginForm';
import { showTemporaryLoginModal } from './TemporaryLoginModal';

// Mocks
vi.mock('../hooks/useLoginForm', () => ({
  useLoginForm: vi.fn(),
}));

vi.mock('@/features/Register/components/ModalRegister', () => ({
  showModalRegister: vi.fn(),
}));

vi.mock('./TemporaryLoginModal', () => ({
  showTemporaryLoginModal: vi.fn(),
}));

describe('LoginForm', () => {
  const mockRegister = vi.fn(
    <TFieldName extends FieldPath<LoginFormData>>(
      name: TFieldName
    ): UseFormRegisterReturn<TFieldName> => ({
      onChange: vi.fn(),
      onBlur: vi.fn(),
      name,
      ref: vi.fn(),
    })
  );
  const mockHandleSubmit: UseFormHandleSubmit<LoginFormData> = vi.fn(
    (callback: (data: LoginFormData) => void) =>
      async (e?: React.BaseSyntheticEvent) => {
        e?.preventDefault();
        await callback({ email: 'test@example.com' });
      }
  );
  const mockErrors: { email?: FieldError } = {};
  const mockEmail = '';
  const mockOnSubmit = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useLoginForm).mockReturnValue({
      email: mockEmail,
      register: mockRegister,
      handleSubmit: mockHandleSubmit,
      errors: mockErrors,
      onSubmit: mockOnSubmit,
    });
  });

  test('deve renderizar o título e os campos do formulário', () => {
    render(<LoginForm />);

    expect(screen.getByText('Faça seu cadastro')).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText('digite seu e-mail')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Criar conta' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', {
        name: 'Já começou sua conta? Finalize aqui!',
      })
    ).toBeInTheDocument();
  });

  test('deve exibir mensagem de erro para email inválido', () => {
    vi.mocked(useLoginForm).mockReturnValue({
      email: 'invalid',
      register: mockRegister,
      handleSubmit: mockHandleSubmit,
      errors: { email: { message: 'Email inválido', type: 'manual' } },
      onSubmit: mockOnSubmit,
    });

    render(<LoginForm />);
    expect(screen.getByText('Email inválido')).toBeInTheDocument();
  });

  test('deve chamar showModalRegister ao submeter o formulário com email válido', async () => {
    vi.mocked(useLoginForm).mockReturnValue({
      email: 'test@example.com',
      register: mockRegister,
      handleSubmit: vi.fn(
        (callback: (data: LoginFormData) => void) =>
          async (e?: React.BaseSyntheticEvent) => {
            e?.preventDefault();
            await callback({ email: 'test@example.com' });
          }
      ),
      errors: {},
      onSubmit: vi.fn(data => showModalRegister({ email: data.email })),
    });

    render(<LoginForm />);
    const submitButton = screen.getByRole('button', { name: 'Criar conta' });
    await userEvent.click(submitButton);

    expect(showModalRegister).toHaveBeenCalledWith({
      email: 'test@example.com',
    });
  });

  test('deve chamar showTemporaryLoginModal ao clicar no botão de finalizar', async () => {
    render(<LoginForm />);
    const finalizeButton = screen.getByRole('button', {
      name: 'Já começou sua conta? Finalize aqui!',
    });
    await userEvent.click(finalizeButton);

    expect(showTemporaryLoginModal).toHaveBeenCalledTimes(1);
  });

  test('botão Criar conta deve estar desabilitado se o email for inválido', () => {
    vi.mocked(useLoginForm).mockReturnValue({
      email: 'invalid',
      register: mockRegister,
      handleSubmit: mockHandleSubmit,
      errors: { email: { message: 'Email inválido', type: 'manual' } },
      onSubmit: mockOnSubmit,
    });

    render(<LoginForm />);
    const submitButton = screen.getByRole('button', { name: 'Criar conta' });
    expect(submitButton).toBeDisabled();
  });

  test('botão Criar conta deve estar habilitado se o email for válido', () => {
    vi.mocked(useLoginForm).mockReturnValue({
      email: 'test@example.com',
      register: mockRegister,
      handleSubmit: mockHandleSubmit,
      errors: {},
      onSubmit: mockOnSubmit,
    });

    render(<LoginForm />);
    const submitButton = screen.getByRole('button', { name: 'Criar conta' });
    expect(submitButton).not.toBeDisabled();
  });
});
