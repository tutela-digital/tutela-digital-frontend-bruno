import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { Plan, PlanGroup } from '../types';

import { PlanSummary } from './PlanSummary';

const basePlan: Plan = {
  id: 'plan1',
  name: '5GB',
  amount: 1000,
  interval: 'Monthly',
  installments: 1,
  trialPeriod: 0,
};

const planGroups: PlanGroup[] = [
  {
    interval: 'Monthly',
    plans: [
      { ...basePlan, id: 'plan0', name: '2GB' },
      { ...basePlan, id: 'plan1', name: '5GB' },
      { ...basePlan, id: 'plan2', name: '10GB' },
    ],
  },
];

describe('PlanSummary', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve exibir o título e informações do plano selecionado', () => {
    render(<PlanSummary plan={basePlan} planGroups={planGroups} />);
    expect(screen.getByText(/plano selecionado/i)).toBeInTheDocument();
    expect(screen.getByText('5GB - Mensal')).toBeInTheDocument();
  });

  test('deve exibir o badge "Recomendado" se o plano for recomendado', () => {
    render(<PlanSummary plan={basePlan} planGroups={planGroups} />);
    expect(screen.getByText(/recomendado/i)).toBeInTheDocument();
  });

  test('não deve exibir o badge "Recomendado" se o plano não for recomendado', () => {
    const notRecommendedPlan = { ...basePlan, id: 'plan0', name: '2GB' };
    render(<PlanSummary plan={notRecommendedPlan} planGroups={planGroups} />);
    expect(screen.queryByText(/recomendado/i)).toBeNull();
  });

  test('deve exibir o tamanho e o período do plano formatados', () => {
    render(<PlanSummary plan={basePlan} planGroups={planGroups} />);
    expect(screen.getByText('5GB - Mensal')).toBeInTheDocument();
  });
});
