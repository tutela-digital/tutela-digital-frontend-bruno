import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen, waitFor } from '@/test/test-utils';

import Payment from './Payment';

// Mock do hook useWizard (Step)
vi.mock('../hooks/useWizard', () => ({
  Step: {
    PAGAMENTO: 'pagamento',
  },
}));

describe('Payment', () => {
  const mockOnSubmit = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve renderizar todos os campos obrigatórios', () => {
    render(<Payment onSubmit={mockOnSubmit} />);

    expect(screen.getByLabelText(/número do cartão/i)).toBeInTheDocument();
    expect(
      screen.getByLabelText(/nome impresso no cartão/i)
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/data de validade/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/cvv/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/cpf\/cnpj/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/celular/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/e-mail/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/endereço/i)).toBeInTheDocument();

    // Para o campo "Número" do endereço, vamos usar o placeholder específico
    expect(screen.getByPlaceholderText('Ex: 123')).toBeInTheDocument();

    expect(screen.getByLabelText(/complemento/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/cep/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/cidade/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/estado/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/país/i)).toBeInTheDocument();
  });

  test('deve ter valor padrão "Brasil" no campo país', () => {
    render(<Payment onSubmit={mockOnSubmit} />);

    const countryField = screen.getByLabelText(/país/i);
    expect(countryField).toHaveValue('Brasil');
  });

  test('deve validar formato da máscara do número do cartão', async () => {
    const user = userEvent.setup();
    render(<Payment onSubmit={mockOnSubmit} />);

    const cardNumberField = screen.getByLabelText(/número do cartão/i);

    await user.type(cardNumberField, '1234567890123456');

    await waitFor(() => {
      expect(cardNumberField).toHaveValue('1234-5678-9012-3456');
    });
  });

  test('deve validar formato da máscara da data de validade', async () => {
    const user = userEvent.setup();
    render(<Payment onSubmit={mockOnSubmit} />);

    const expiryField = screen.getByLabelText(/data de validade/i);

    await user.type(expiryField, '122025');

    await waitFor(() => {
      expect(expiryField).toHaveValue('12/2025');
    });
  });

  test('deve validar formato da máscara do CVV', async () => {
    const user = userEvent.setup();
    render(<Payment onSubmit={mockOnSubmit} />);

    const cvvField = screen.getByLabelText(/cvv/i);

    await user.type(cvvField, '123');

    await waitFor(() => {
      expect(cvvField).toHaveValue('123');
    });
  });

  test('deve validar formato da máscara do telefone', async () => {
    const user = userEvent.setup();
    render(<Payment onSubmit={mockOnSubmit} />);

    const phoneField = screen.getByLabelText(/celular/i);

    await user.type(phoneField, '11999999999');

    await waitFor(() => {
      expect(phoneField).toHaveValue('(11) 9 9999-9999');
    });
  });

  test('deve validar formato da máscara do CEP', async () => {
    const user = userEvent.setup();
    render(<Payment onSubmit={mockOnSubmit} />);

    const zipCodeField = screen.getByLabelText(/cep/i);

    await user.type(zipCodeField, '12345678');

    await waitFor(() => {
      expect(zipCodeField).toHaveValue('12345-678');
    });
  });

  test('deve converter nome do titular para maiúsculas', async () => {
    const user = userEvent.setup();
    render(<Payment onSubmit={mockOnSubmit} />);

    const holderField = screen.getByLabelText(/nome impresso no cartão/i);

    await user.type(holderField, 'joão silva');

    // Verifica se o campo tem a classe uppercase
    expect(holderField).toHaveClass('uppercase');
  });

  test('deve mostrar placeholders corretos nos campos', () => {
    render(<Payment onSubmit={mockOnSubmit} />);

    expect(
      screen.getByPlaceholderText('1234-5678-9876-5432')
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText('Ex: RODOLFO D. RAMOS')
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText('12/2032')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Ex: 999')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('(99) 9 9999-9999')).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText('ex: rodolfo@tutela.com.br')
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText('Ex: Rua do limoeiro, 123')
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Ex: 123')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Ex: Apto 123')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('12345-678')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Ex: São Paulo')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Ex: SP')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Ex: Brasil')).toBeInTheDocument();
  });

  test('deve aceitar entrada de dados em todos os campos', async () => {
    const user = userEvent.setup();
    render(<Payment onSubmit={mockOnSubmit} />);

    // Preenche todos os campos
    await user.type(
      screen.getByLabelText(/número do cartão/i),
      '4532123456789012'
    );
    await user.type(
      screen.getByLabelText(/nome impresso no cartão/i),
      'JOÃO SILVA'
    );
    await user.type(screen.getByLabelText(/data de validade/i), '122025');
    await user.type(screen.getByLabelText(/cvv/i), '123');
    await user.type(screen.getByLabelText(/cpf\/cnpj/i), '12345678901');
    await user.type(screen.getByLabelText(/celular/i), '11999999999');
    await user.type(screen.getByLabelText(/e-mail/i), 'joao@example.com');
    await user.type(screen.getByLabelText(/endereço/i), 'Rua das Flores, 123');

    // Para o campo número do endereço, usar placeholder como identificador
    await user.type(screen.getByPlaceholderText('Ex: 123'), '123');

    await user.type(screen.getByLabelText(/complemento/i), 'Apto 45');
    await user.type(screen.getByLabelText(/cep/i), '01234567');
    await user.type(screen.getByLabelText(/cidade/i), 'São Paulo');
    await user.type(screen.getByLabelText(/estado/i), 'SP');

    // Verifica se os valores foram preenchidos corretamente
    await waitFor(() => {
      expect(screen.getByLabelText(/número do cartão/i)).toHaveValue(
        '4532-1234-5678-9012'
      );
      expect(screen.getByLabelText(/nome impresso no cartão/i)).toHaveValue(
        'JOÃO SILVA'
      );
      expect(screen.getByLabelText(/data de validade/i)).toHaveValue('12/2025');
      expect(screen.getByLabelText(/cvv/i)).toHaveValue('123');
      expect(screen.getByLabelText(/cpf\/cnpj/i)).toHaveValue('12345678901');
      expect(screen.getByLabelText(/celular/i)).toHaveValue('(11) 9 9999-9999');
      expect(screen.getByLabelText(/e-mail/i)).toHaveValue('joao@example.com');
      expect(screen.getByLabelText(/endereço/i)).toHaveValue(
        'Rua das Flores, 123'
      );
      expect(screen.getByPlaceholderText('Ex: 123')).toHaveValue('123');
      expect(screen.getByLabelText(/complemento/i)).toHaveValue('Apto 45');
      expect(screen.getByLabelText(/cep/i)).toHaveValue('01234-567');
      expect(screen.getByLabelText(/cidade/i)).toHaveValue('São Paulo');
      expect(screen.getByLabelText(/estado/i)).toHaveValue('SP');
      expect(screen.getByLabelText(/país/i)).toHaveValue('Brasil');
    });
  });

  test('deve exibir erro para email inválido', async () => {
    const user = userEvent.setup();
    render(<Payment onSubmit={mockOnSubmit} />);

    const emailField = screen.getByLabelText(/e-mail/i);

    await user.type(emailField, 'email-invalido');
    await user.tab(); // Trigger onBlur validation

    await waitFor(() => {
      expect(screen.getByText(/e-mail inválido/i)).toBeInTheDocument();
    });
  });

  test('deve exibir erro para CVV inválido', async () => {
    const user = userEvent.setup();
    render(<Payment onSubmit={mockOnSubmit} />);

    const cvvField = screen.getByLabelText(/cvv/i);

    await user.type(cvvField, '12'); // CVV com menos de 3 dígitos
    await user.tab(); // Trigger onBlur validation

    await waitFor(() => {
      expect(screen.getByText(/cvv deve ter 3 dígitos/i)).toBeInTheDocument();
    });
  });

  test('deve exibir erro para data de validade vencida', async () => {
    const user = userEvent.setup();
    render(<Payment onSubmit={mockOnSubmit} />);

    const expiryField = screen.getByLabelText(/data de validade/i);

    await user.type(expiryField, '012020'); // Data no passado
    await user.tab(); // Trigger onBlur validation

    await waitFor(() => {
      expect(screen.getByText(/cartão vencido/i)).toBeInTheDocument();
    });
  });

  test('deve organizar campos em layout adequado', () => {
    render(<Payment onSubmit={mockOnSubmit} />);

    // Verifica se há um formulário com o ID correto
    const form = document.getElementById('pagamento');
    expect(form).toBeInTheDocument();
    expect(form?.tagName.toLowerCase()).toBe('form');

    // Verifica se está dentro de um ScrollPanel
    const scrollContainer = form?.closest('.p-scrollpanel');
    expect(scrollContainer).toBeInTheDocument();
  });

  test('deve ter ID correto no formulário', () => {
    render(<Payment onSubmit={mockOnSubmit} />);

    const form = document.getElementById('pagamento');
    expect(form).toBeInTheDocument();
    expect(form).toHaveAttribute('id', 'pagamento');
  });
});
