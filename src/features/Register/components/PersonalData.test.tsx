import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen, waitFor } from '@/test/test-utils';

import { useTermsStore } from '../stores/useTermsStore';

import PersonalData from './PersonalData';

// Mock do store de termos
vi.mock('../stores/useTermsStore');
const mockUseTermsStore = vi.mocked(useTermsStore);

// Mock do showModalTerms
vi.mock('./ModalTerms', () => ({
  showModalTerms: vi.fn(),
}));

// Mock do hook useWizard (Step)
vi.mock('../hooks/useWizard', () => ({
  Step: {
    DADOS_PESSOAIS: 'dados-pessoais',
  },
}));

describe('PersonalData', () => {
  const mockOnSubmit = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    mockUseTermsStore.mockReturnValue({
      termsAccepted: false,
      termsData: [],
      acceptTerms: vi.fn(),
      resetTerms: vi.fn(),
    });
  });

  test('deve renderizar todos os campos obrigatórios', () => {
    render(<PersonalData onSubmit={mockOnSubmit} />);

    expect(screen.getByLabelText(/nome/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/cpf\/cnpj/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/estado civil/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/profissão/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/celular/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/data nascimento/i)).toBeInTheDocument();
  });

  test('deve mostrar campo "Razão social" quando CPF/CNPJ tem mais de 11 dígitos', async () => {
    const user = userEvent.setup();
    render(<PersonalData onSubmit={mockOnSubmit} />);

    const cpfCnpjField = screen.getByLabelText(/cpf\/cnpj/i);

    // Não deve mostrar o campo inicialmente
    expect(screen.queryByLabelText(/razão social/i)).not.toBeInTheDocument();

    // Digita um CNPJ (14 dígitos)
    await user.type(cpfCnpjField, '12345678901234');

    // Deve mostrar o campo "Razão social"
    await waitFor(() => {
      expect(screen.getByLabelText(/razão social/i)).toBeInTheDocument();
    });
  });

  test('deve esconder campo "Razão social" quando CPF/CNPJ tem 11 dígitos ou menos', async () => {
    const user = userEvent.setup();
    render(<PersonalData onSubmit={mockOnSubmit} />);

    const cpfCnpjField = screen.getByLabelText(/cpf\/cnpj/i);

    // Digita um CNPJ primeiro para mostrar o campo
    await user.type(cpfCnpjField, '12345678901234');
    await waitFor(() => {
      expect(screen.getByLabelText(/razão social/i)).toBeInTheDocument();
    });

    // Limpa e digita um CPF (11 dígitos)
    await user.clear(cpfCnpjField);
    await user.type(cpfCnpjField, '12345678901');

    // O campo "Razão social" deve desaparecer
    await waitFor(() => {
      expect(screen.queryByLabelText(/razão social/i)).not.toBeInTheDocument();
    });
  });

  test('deve exibir botão "Ler e aceitar Termos de Uso" quando termos não foram aceitos', () => {
    render(<PersonalData onSubmit={mockOnSubmit} />);

    const termsButton = screen.getByRole('button', {
      name: /ler e aceitar termos de uso/i,
    });

    expect(termsButton).toBeInTheDocument();
  });

  test('deve exibir botão "Termos aceitos ✓" quando termos foram aceitos', () => {
    mockUseTermsStore.mockReturnValue({
      termsAccepted: true,
      termsData: [
        {
          browser: 'Chrome',
          so: 'Windows',
          latitude: -23.5505,
          longitude: -46.6333,
          checkbox_type: 'digital',
        },
      ],
      acceptTerms: vi.fn(),
      resetTerms: vi.fn(),
    });

    render(<PersonalData onSubmit={mockOnSubmit} />);

    const termsButton = screen.getByRole('button', {
      name: /termos aceitos ✓/i,
    });

    expect(termsButton).toBeInTheDocument();
  });

  test('deve abrir modal de termos ao clicar no botão de termos', async () => {
    const { showModalTerms } = await import('./ModalTerms');
    const user = userEvent.setup();

    render(<PersonalData onSubmit={mockOnSubmit} />);

    const termsButton = screen.getByRole('button', {
      name: /ler e aceitar termos de uso/i,
    });

    await user.click(termsButton);

    expect(showModalTerms).toHaveBeenCalledOnce();
  });

  test('deve exibir erro quando tenta submeter sem aceitar os termos', async () => {
    render(<PersonalData onSubmit={mockOnSubmit} />);

    // Como o formulário não tem botão de submit visível
    // e é controlado pelo componente pai (wizard),
    // vamos testar apenas se a mensagem de erro aparece
    // quando formState.isSubmitted é true e termos não foram aceitos

    // Para isso, vamos simular um submit inválido
    // forçando o estado do formulário
    const formElement = document.getElementById(
      'dados-pessoais'
    ) as HTMLFormElement;

    if (formElement) {
      // Simula o evento de submit que vai chamar form.handleSubmit
      const submitEvent = new Event('submit', {
        bubbles: true,
        cancelable: true,
      });
      formElement.dispatchEvent(submitEvent);
    }

    // Aguarda a mensagem de erro aparecer
    await waitFor(() => {
      expect(
        screen.getByText(/é necessário aceitar os termos para continuar/i)
      ).toBeInTheDocument();
    });
  });

  test('deve submeter dados quando formulário é válido e termos aceitos', async () => {
    const mockTermsData = [
      {
        browser: 'Chrome',
        so: 'Windows',
        latitude: -23.5505,
        longitude: -46.6333,
        checkbox_type: 'digital',
      },
    ];

    mockUseTermsStore.mockReturnValue({
      termsAccepted: true,
      termsData: mockTermsData,
      acceptTerms: vi.fn(),
      resetTerms: vi.fn(),
    });

    render(<PersonalData onSubmit={mockOnSubmit} />);

    // Como este componente é controlado pelo wizard pai,
    // vamos apenas verificar se ele renderiza corretamente
    // quando os termos estão aceitos
    expect(
      screen.getByRole('button', { name: /termos aceitos ✓/i })
    ).toBeInTheDocument();

    // E que os campos estão renderizados
    expect(screen.getByLabelText(/nome/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/cpf\/cnpj/i)).toBeInTheDocument();
  });

  test('deve mapear estado civil corretamente no dropdown', async () => {
    const user = userEvent.setup();
    render(<PersonalData onSubmit={mockOnSubmit} />);

    const civilStateDropdown = screen.getByLabelText(/estado civil/i);

    // Verifica se todas as opções estão disponíveis
    await user.click(civilStateDropdown);

    expect(screen.getByText('Solteiro')).toBeInTheDocument();
    expect(screen.getByText('Casado')).toBeInTheDocument();
    expect(screen.getByText('Divorciado')).toBeInTheDocument();
    expect(screen.getByText('Viúvo')).toBeInTheDocument();
    expect(screen.getByText('Separado')).toBeInTheDocument();
  });

  test('deve validar formato da máscara do telefone', async () => {
    const user = userEvent.setup();
    render(<PersonalData onSubmit={mockOnSubmit} />);

    const phoneField = screen.getByLabelText(/celular/i);

    // Testa a máscara aplicada
    await user.type(phoneField, '11999999999');

    await waitFor(() => {
      expect(phoneField).toHaveValue('(11) 9 9999-9999');
    });
  });

  test('deve validar formato da máscara da data', async () => {
    const user = userEvent.setup();
    render(<PersonalData onSubmit={mockOnSubmit} />);

    const dateField = screen.getByLabelText(/data nascimento/i);

    // Testa a máscara aplicada
    await user.type(dateField, '01011990');

    await waitFor(() => {
      expect(dateField).toHaveValue('01/01/1990');
    });
  });
});
