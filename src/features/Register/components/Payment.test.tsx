import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import Payment from './Payment';

const mockOnSubmit = vi.fn(dados =>
  console.log('Formulário enviado com:', dados)
);

describe('Componente de Pagamento', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve renderizar todos os campos do formulário corretamente', () => {
    render(<Payment onSubmit={mockOnSubmit} />);

    expect(screen.getByLabelText('Número do cartão')).toBeInTheDocument();
    expect(
      screen.getByLabelText('Nome impresso no cartão')
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Data de validade')).toBeInTheDocument();
    expect(screen.getByLabelText('CVV')).toBeInTheDocument();
    expect(screen.getByLabelText('CPF/CNPJ')).toBeInTheDocument();
    expect(screen.getByLabelText('Celular (WhatsApp)')).toBeInTheDocument();
    expect(screen.getByLabelText('E-mail')).toBeInTheDocument();
    expect(screen.getByLabelText('Endereço')).toBeInTheDocument();
    expect(screen.getByLabelText('Número')).toBeInTheDocument();
    expect(screen.getByLabelText('Complemento')).toBeInTheDocument();
    expect(screen.getByLabelText('CEP')).toBeInTheDocument();
    expect(screen.getByLabelText('Cidade')).toBeInTheDocument();
    expect(screen.getByLabelText('Estado')).toBeInTheDocument();
    expect(screen.getByLabelText('País')).toBeInTheDocument();
  });
});
