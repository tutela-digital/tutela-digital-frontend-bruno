/* eslint-disable @typescript-eslint/no-explicit-any */
import { screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';

import { render } from '@/test/test-utils';

import { TemporaryLoginModalView } from './TemporaryLoginModalView';

// Mock do React Hook Form
vi.mock('react-hook-form', () => ({
  Controller: ({ render: renderProp }: any) => {
    // Simula o comportamento do Controller
    return renderProp({
      field: {
        onChange: vi.fn(),
        onBlur: vi.fn(),
        value: '',
        name: 'birth_date',
        ref: vi.fn(),
      },
      fieldState: { error: undefined },
      formState: { errors: {} },
    });
  },
}));

describe('TemporaryLoginModalView', () => {
  const mockForm = {
    register: vi.fn(() => ({
      onChange: vi.fn(),
      onBlur: vi.fn(),
      ref: vi.fn(),
      name: 'test',
    })),
    handleSubmit: vi.fn(() => vi.fn()),
    control: {
      register: vi.fn(),
      _names: {
        array: new Set(),
        mount: new Set(),
        unMount: new Set(),
        watch: new Set(),
      },
      _subjects: {
        values: { next: vi.fn(), subscribe: vi.fn() },
        array: { next: vi.fn(), subscribe: vi.fn() },
        state: { next: vi.fn(), subscribe: vi.fn() },
      },
      _getDirty: vi.fn(),
      _formState: {
        isDirty: false,
        isLoading: false,
        isSubmitted: false,
        isSubmitSuccessful: false,
        isSubmitting: false,
        isValidating: false,
        isValid: false,
        errors: {},
      },
    },
    formState: {
      errors: {},
    },
  };

  const defaultProps = {
    visible: true,
    onHide: vi.fn(),
    form: mockForm as any,
    isPending: false,
    handleSubmit: vi.fn(),
  };

  const renderModalView = (props = {}) => {
    return render(<TemporaryLoginModalView {...defaultProps} {...props} />);
  };

  test('deve renderizar modal quando visible é true', () => {
    renderModalView();

    expect(screen.getByText(/continuar cadastro/i)).toBeInTheDocument();
  });

  test('deve renderizar campos CPF/CNPJ e Data de Nascimento', () => {
    renderModalView();

    expect(screen.getByLabelText(/cpf\/cnpj/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/data nascimento/i)).toBeInTheDocument();
  });

  test('deve renderizar botão de confirmação', () => {
    renderModalView();

    expect(
      screen.getByRole('button', { name: /confirmar/i })
    ).toBeInTheDocument();
  });

  test('deve mostrar placeholder correto nos campos', () => {
    renderModalView();

    expect(screen.getByPlaceholderText(/somente números/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/dd\/mm\/aaaa/i)).toBeInTheDocument();
  });

  test('deve mostrar estado de carregamento quando isPending é true', () => {
    renderModalView({ isPending: true });

    expect(screen.getByText(/aguarde.../i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /aguarde.../i })).toBeDisabled();
  });

  test('deve mostrar botão habilitado quando não está carregando', () => {
    renderModalView({ isPending: false });

    const button = screen.getByRole('button', { name: /confirmar/i });
    expect(button).toBeInTheDocument();
    expect(button).not.toBeDisabled();
  });

  test('deve mostrar mensagens de erro quando existem', () => {
    const formWithErrors = {
      ...mockForm,
      formState: {
        errors: {
          cpf_cnpj: { message: 'CPF é obrigatório' },
          birth_date: { message: 'Data de nascimento é obrigatória' },
        },
      },
    };

    renderModalView({ form: formWithErrors });

    expect(screen.getByText(/cpf é obrigatório/i)).toBeInTheDocument();
    expect(
      screen.getByText(/data de nascimento é obrigatória/i)
    ).toBeInTheDocument();
  });

  test('deve ter máscara aplicada no campo de data', () => {
    renderModalView();

    const dateInput = screen.getByLabelText(/data nascimento/i);
    expect(dateInput).toHaveAttribute('placeholder', 'DD/MM/AAAA');
  });

  test('deve aplicar classe CSS primary-button no botão', () => {
    renderModalView();

    const button = screen.getByRole('button', { name: /confirmar/i });
    expect(button).toHaveClass('primary-button');
  });

  test('deve ter tipo submit no botão', () => {
    renderModalView();

    const button = screen.getByRole('button', { name: /confirmar/i });
    expect(button).toHaveAttribute('type', 'submit');
  });
});
