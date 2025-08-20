import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { Plan, PlanGroup } from '../types';

import { PlanTabs } from './PlanTabs';

const plans: Plan[] = [
  {
    id: 'plan0',
    name: '2GB',
    amount: 500,
    interval: 'Monthly',
    installments: 1,
    trialPeriod: 0,
  },
  {
    id: 'plan1',
    name: '5GB',
    amount: 1000,
    interval: 'Monthly',
    installments: 1,
    trialPeriod: 0,
  },
  {
    id: 'plan2',
    name: '10GB',
    amount: 2000,
    interval: 'Monthly',
    installments: 1,
    trialPeriod: 0,
  },
];

const planGroups: PlanGroup[] = [
  { interval: 'Monthly', plans },
  { interval: 'Annual', plans: plans.map(p => ({ ...p, interval: 'Annual' })) },
];

describe('PlanTabs', () => {
  const onTabChange = vi.fn();
  const onSelectPlan = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve renderizar abas com os rótulos corretos', () => {
    render(
      <PlanTabs
        planGroups={planGroups}
        activeTabIndex={0}
        planId={undefined}
        onTabChange={onTabChange}
        onSelectPlan={onSelectPlan}
      />
    );
    expect(screen.getByRole('tab', { name: /mensal/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /anual/i })).toBeInTheDocument();
  });

  test('deve chamar onTabChange ao trocar de aba', async () => {
    const user = userEvent.setup();
    render(
      <PlanTabs
        planGroups={planGroups}
        activeTabIndex={0}
        planId={undefined}
        onTabChange={onTabChange}
        onSelectPlan={onSelectPlan}
      />
    );
    await user.click(screen.getByRole('tab', { name: /anual/i }));
    expect(onTabChange).toHaveBeenCalled();
  });

  test('deve renderizar os cards de planos da aba ativa', () => {
    render(
      <PlanTabs
        planGroups={planGroups}
        activeTabIndex={1}
        planId={undefined}
        onTabChange={onTabChange}
        onSelectPlan={onSelectPlan}
      />
    );
    expect(screen.getByText('2GB')).toBeInTheDocument();
    expect(screen.getByText('5GB')).toBeInTheDocument();
    expect(screen.getByText('10GB')).toBeInTheDocument();
  });

  test('deve destacar o card selecionado', () => {
    render(
      <PlanTabs
        planGroups={planGroups}
        activeTabIndex={0}
        planId={'plan1'}
        onTabChange={onTabChange}
        onSelectPlan={onSelectPlan}
      />
    );
    // O botão "Selecionado" só aparece no card selecionado
    expect(
      screen.getByRole('button', { name: /selecionado/i })
    ).toBeInTheDocument();
  });

  test('deve chamar onSelectPlan ao clicar em um card', async () => {
    const user = userEvent.setup();
    render(
      <PlanTabs
        planGroups={planGroups}
        activeTabIndex={0}
        planId={undefined}
        onTabChange={onTabChange}
        onSelectPlan={onSelectPlan}
      />
    );
    await user.click(screen.getByText('2GB'));
    expect(onSelectPlan).toHaveBeenCalledWith(plans[0]);
  });
});
