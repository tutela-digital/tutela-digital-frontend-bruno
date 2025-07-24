import { Plan } from '../types';

export const formatPrice = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value / 100);
};

export const formatPeriod = (range: string) => {
  switch (range) {
    case 'month':
      return 'mês';
    case 'year':
    case 'yearly':
    case 'Annual':
      return 'ano';
    case 'Monthly':
      return 'mês';
    case 'semester':
    case 'Semester':
    case 'semiannual':
    case 'SemiAnnual':
      return '6 meses';
    default:
      return range;
  }
};

export const formatTabLabel = (interval: string) => {
  switch (interval) {
    case 'month':
    case 'Monthly':
      return 'Mensal';
    case 'semester':
    case 'Semester':
    case 'semiannual':
    case 'SemiAnnual':
      return 'Semestral';
    case 'year':
    case 'yearly':
    case 'Annual':
      return 'Anual';
    default:
      return interval;
  }
};

export const getStorageSize = (planName: string) => {
  const match = planName.match(/(\d+\s*GB)/i);
  return match ? match[0].replace(/\s/g, '') : planName;
};

export const isRecommendedPlan = (plan: Plan, plans: Plan[]) => {
  if (plans.length === 3) {
    return plans[1].id === plan.id;
  }
  return (
    plan.name.toLowerCase().includes('5gb') ||
    plans.indexOf(plan) === Math.floor(plans.length / 2)
  );
};

export const generateWhatsAppMessage = () => {
  return encodeURIComponent(
    'Olá! Gostaria de solicitar um plano personalizado.'
  );
};
