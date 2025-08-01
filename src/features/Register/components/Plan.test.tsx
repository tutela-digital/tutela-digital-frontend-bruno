import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import * as usePlanSelectionModule from '../hooks/usePlanSelection';

import PlanStep from './Plan';

let mockUsePlanSelection: ReturnType<typeof vi.spyOn>;

const baseReturn = {
  planGroups: [
    {
      id: 'group1',
      name: 'Grupo 1',
      interval: 'Monthly',
      plans: [
        {
          id: 'planA',
          name: 'Plano A',
          amount: 100,
          interval: 'Monthly',
          installments: 1,
          trialPeriod: 0,
        },
      ],
    },
    {
      id: 'group2',
      name: 'Grupo 2',
      interval: 'Annual',
      plans: [
        {
          id: 'planB',
          name: 'Plano B',
          amount: 100,
          interval: 'Annual',
          installments: 1,
          trialPeriod: 0,
        },
      ],
    },
  ],
  isLoading: false,
  plan: null,
  planId: '',
  activeTabIndex: 0,
  setActiveTabIndex: vi.fn(),
  handleSelectPlan: vi.fn(),
  handleSubmit: vi.fn(e => e.preventDefault()),
  handleWhatsAppContact: vi.fn(),
};

describe('PlanStep', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUsePlanSelection = vi.spyOn(usePlanSelectionModule, 'usePlanSelection');
  });

  test('deve mostrar status de carregando', () => {
    mockUsePlanSelection.mockReturnValue({ ...baseReturn, isLoading: true });
    render(<PlanStep />);
    // O spinner tem role="progressbar" (do PrimeReact)
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  test('deve mostrar status de vazio', () => {
    mockUsePlanSelection.mockReturnValue({ ...baseReturn, planGroups: [] });
    render(<PlanStep />);
    expect(
      screen.getByText('Nenhum plano disponível no momento.')
    ).toBeInTheDocument();
  });

  test('deve renderizar cabeçalho e abas de planos', () => {
    mockUsePlanSelection.mockReturnValue(baseReturn);
    render(<PlanStep />);
    expect(
      screen.getByRole('heading', { name: /escolha seu plano/i })
    ).toBeInTheDocument();
    // Os labels das abas são "Mensal" e "Anual" conforme o mock
    expect(screen.getByText('Mensal')).toBeInTheDocument();
    expect(screen.getByText('Anual')).toBeInTheDocument();
  });

  test('deve chamar handleSelectPlan ao selecionar plano', async () => {
    const user = userEvent.setup();
    const handleSelectPlan = vi.fn();
    mockUsePlanSelection.mockReturnValue({ ...baseReturn, handleSelectPlan });
    render(<PlanStep />);
    const planButton = screen.getByText(/plano a/i);
    await user.click(planButton);
    expect(handleSelectPlan).toHaveBeenCalled();
  });

  test('deve chamar handleSubmit ao submeter o formulário', async () => {
    const handleSubmit = vi.fn(e => e.preventDefault());
    mockUsePlanSelection.mockReturnValue({ ...baseReturn, handleSubmit });
    const { container } = render(<PlanStep />);
    const form = container.querySelector('form');
    expect(form).toBeTruthy();
    if (form) {
      form.dispatchEvent(
        new window.Event('submit', { bubbles: true, cancelable: true })
      );
    }
    expect(handleSubmit).toHaveBeenCalled();
  });

  test('deve mostrar resumo do plano quando plan está definido', () => {
    const plan = {
      id: 'planA',
      name: '5GB',
      amount: 100,
      interval: 'Monthly',
      installments: 1,
      trialPeriod: 0,
    };
    mockUsePlanSelection.mockReturnValue({ ...baseReturn, plan });
    render(<PlanStep />);
    // O resumo mostra "Plano Selecionado" e o nome do plano formatado
    expect(screen.getByText(/plano selecionado/i)).toBeInTheDocument();
    expect(screen.getByText(/5GB/i)).toBeInTheDocument();
  });

  test('deve chamar handleWhatsAppContact ao clicar no botão do WhatsApp', async () => {
    const user = userEvent.setup();
    const handleWhatsAppContact = vi.fn();
    mockUsePlanSelection.mockReturnValue({
      ...baseReturn,
      handleWhatsAppContact,
    });
    render(<PlanStep />);
    const whatsappButton = screen.getByRole('button', { name: /whatsapp/i });
    await user.click(whatsappButton);
    expect(handleWhatsAppContact).toHaveBeenCalled();
  });
});
