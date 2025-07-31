import { create } from 'zustand';

import { Plan } from '../types';

export const Step = {
  DADOS_PESSOAIS: 'dados_pessoais',
  PLANO: 'plano',
  PAGAMENTO: 'pagamento',
  AGENDAMENTO: 'agendamento',
  CERTIFICADO: 'certificado',
} as const;

export type Step = (typeof Step)[keyof typeof Step];

type Steps = {
  id: number;
  label: string;
  description: string;
  value: Step;
};

export const steps: Steps[] = [
  {
    id: 1,
    label: 'Dados',
    description: 'Dados básicos',
    value: Step.DADOS_PESSOAIS,
  },
  { id: 2, label: 'Plano', description: 'Escolha um plano', value: Step.PLANO },
  {
    id: 3,
    label: 'Pagamento',
    description: 'Valor do plano',
    value: Step.PAGAMENTO,
  },
  {
    id: 4,
    label: 'Login',
    description: 'Configurar certificado',
    value: Step.CERTIFICADO,
  },
  {
    id: 5,
    label: 'Agendamento',
    description: 'Agendar verificação de identidade',
    value: Step.AGENDAMENTO,
  },
];

interface State {
  step: Step;
  setStep: (step: Step) => void;
  initializeStep: (step?: Step) => void;
  gotToNextStep: () => void;
  gotToPrevStep: () => void;

  userId?: string;
  setUserId: (userId: string) => void;

  planId?: string | number;
  setPlanId: (planoId: string | number) => void;

  plan?: Plan;
  setPlan: (plano: Plan) => void;

  temporaryLogin?: {
    cpf_cnpj: string;
    birth_date: string;
  };
  setTemporaryLogin: (temporaryLogin: {
    cpf_cnpj: string;
    birth_date: string;
  }) => void;
}

const useWizard = create<State>((set, get) => ({
  step: Step.DADOS_PESSOAIS,
  setStep: step => set(state => ({ ...state, step })),
  initializeStep: step => {
    if (step) {
      set({ step: step });
    }
  },
  gotToNextStep: () => {
    const currentStepIndex = steps.findIndex(s => s.value === get().step);

    if (currentStepIndex < steps.length - 1) {
      set(state => ({ ...state, step: steps[currentStepIndex + 1].value }));
    }
  },
  gotToPrevStep: () => {
    const currentStepIndex = steps.findIndex(s => s.value === get().step);

    if (currentStepIndex > 0) {
      set(state => ({ ...state, step: steps[currentStepIndex - 1].value }));
    }
  },

  setUserId: userId => set({ userId }),

  setPlanId: planId => set({ planId: planId }),

  setPlan: plan => set({ plan: plan }),

  setTemporaryLogin: temporaryLogin => set({ temporaryLogin: temporaryLogin }),
}));

export default useWizard;
