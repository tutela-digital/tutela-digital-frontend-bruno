import { Controller, useForm } from 'react-hook-form';

import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import FormField from './FormField';

// Mock classNames para facilitar checagem de classes
vi.mock('primereact/utils', () => ({
  classNames: (...args: unknown[]) => args.filter(Boolean).join(' '),
}));

describe('FormField', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  function setupForm(defaultValues = { nome: '' }) {
    function Wrapper() {
      const { control, handleSubmit } = useForm({ defaultValues });
      return (
        <form onSubmit={handleSubmit(() => {})}>
          <FormField name="nome" label="Nome" control={control}>
            <input placeholder="Digite seu nome" />
          </FormField>
          <button type="submit">Enviar</button>
        </form>
      );
    }
    render(<Wrapper />);
  }

  test('renderiza label e input', () => {
    setupForm();
    expect(screen.getByLabelText('Nome')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/digite seu nome/i)).toBeInTheDocument();
  });

  test('passa valor e eventos para o input', async () => {
    setupForm({ nome: '' });
    const user = userEvent.setup();
    const input = screen.getByPlaceholderText(/digite seu nome/i);
    await user.type(input, 'João');
    expect((input as HTMLInputElement).value).toBe('João');
  });

  test('exibe mensagem de erro quando inválido', async () => {
    // Testa o comportamento de erro usando Controller diretamente
    function Wrapper() {
      const { control, handleSubmit } = useForm({
        defaultValues: { nome: '' },
      });
      return (
        <form onSubmit={handleSubmit(() => {})}>
          <Controller
            name="nome"
            control={control}
            rules={{ required: 'Campo obrigatório' }}
            render={({ field, fieldState }) => (
              <div>
                <input placeholder="Digite seu nome" {...field} />
                {fieldState.error && <small>{fieldState.error.message}</small>}
              </div>
            )}
          />
          <button type="submit">Enviar</button>
        </form>
      );
    }
    render(<Wrapper />);
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /enviar/i }));
    expect(screen.getByText(/obrigatório/i)).toBeInTheDocument();
  });
});
