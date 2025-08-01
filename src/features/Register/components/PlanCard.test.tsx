import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { PlanCard } from './PlanCard';

const basePlan = {
  id: 'plan1',
  name: '5GB',
  amount: 1000,
  interval: 'Monthly',
  installments: 1,
  trialPeriod: 0,
};

describe('PlanCard', () => {
  const onSelect = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve exibir nome, preço e período formatados', () => {
    render(
      <PlanCard
        plan={basePlan}
        isSelected={false}
        isRecommended={false}
        hasDiscount={false}
        onSelect={onSelect}
      />
    );
    expect(screen.getByText('5GB')).toBeInTheDocument();
    // Matcher flexível para moeda (ignora espaços unicode)
    expect(
      screen.getByText(content => content.replace(/\s/g, '') === 'R$10,00')
    ).toBeInTheDocument();
    expect(screen.getByText(/por/i)).toBeInTheDocument();
    expect(screen.getByText(/mês/i)).toBeInTheDocument();
  });

  test('deve exibir badge de desconto quando hasDiscount=true', () => {
    render(
      <PlanCard
        plan={basePlan}
        isSelected={false}
        isRecommended={false}
        hasDiscount={true}
        onSelect={onSelect}
      />
    );
    expect(screen.getByText('-17%')).toBeInTheDocument();
  });

  test('deve exibir badge de recomendado quando isRecommended=true', () => {
    render(
      <PlanCard
        plan={basePlan}
        isSelected={false}
        isRecommended={true}
        hasDiscount={false}
        onSelect={onSelect}
      />
    );
    expect(screen.getByText(/plano recomendado/i)).toBeInTheDocument();
  });

  test('deve exibir botão "Selecionado" quando isSelected=true', () => {
    render(
      <PlanCard
        plan={basePlan}
        isSelected={true}
        isRecommended={false}
        hasDiscount={false}
        onSelect={onSelect}
      />
    );
    const btn = screen.getByRole('button', { name: /selecionado/i });
    expect(btn).toBeInTheDocument();
    // O ícone é um <span> com classe 'pi pi-check'
    expect(btn.querySelector('.pi.pi-check')).toBeTruthy();
  });

  test('deve exibir botão "Selecionar" quando não selecionado', () => {
    render(
      <PlanCard
        plan={basePlan}
        isSelected={false}
        isRecommended={false}
        hasDiscount={false}
        onSelect={onSelect}
      />
    );
    expect(
      screen.getByRole('button', { name: /selecionar/i })
    ).toBeInTheDocument();
  });

  test('deve chamar onSelect ao clicar no card', async () => {
    const user = userEvent.setup();
    render(
      <PlanCard
        plan={basePlan}
        isSelected={false}
        isRecommended={false}
        hasDiscount={false}
        onSelect={onSelect}
      />
    );
    await user.click(screen.getByText('5GB'));
    expect(onSelect).toHaveBeenCalledWith(basePlan);
  });

  test('deve chamar onSelect ao clicar no botão', async () => {
    const user = userEvent.setup();
    render(
      <PlanCard
        plan={basePlan}
        isSelected={false}
        isRecommended={false}
        hasDiscount={false}
        onSelect={onSelect}
      />
    );
    await user.click(screen.getByRole('button', { name: /selecionar/i }));
    expect(onSelect).toHaveBeenCalledWith(basePlan);
  });
});
