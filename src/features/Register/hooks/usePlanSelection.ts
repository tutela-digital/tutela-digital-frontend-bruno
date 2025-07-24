import { useEffect, useState } from 'react';

import { useToast } from '@/shared/hooks/use-toast';

import { Plan } from '../types';

import useGetPlans from './useGetPlans';
import useWizard from './useWizard';

export const usePlanSelection = () => {
  const { toast } = useToast();
  const { data: planGroups, isLoading, isError } = useGetPlans();
  const { gotToNextStep, setPlanId, planId, setPlan, plan } = useWizard();
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const handleSelectPlan = (selectedPlan: Plan) => {
    setPlan(selectedPlan);
    setPlanId(selectedPlan.id);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!planId) {
      toast({
        title: 'Selecione um plano',
        description: 'Por favor, selecione um plano para continuar',
        variant: 'destructive',
      });
      return;
    }
    gotToNextStep();
  };

  const handleWhatsAppContact = () => {
    const message = encodeURIComponent(
      'Olá! Gostaria de saber mais sobre os planos da Tutela Digital.'
    );
    window.open(`https://wa.me/5531975460050?text=${message}`, '_blank');
  };

  useEffect(() => {
    if (isError) {
      toast({
        title: 'Erro ao carregar planos',
        description: 'Tente novamente mais tarde',
        variant: 'destructive',
      });
    }
  }, [isError, toast]);

  return {
    planGroups,
    isLoading,
    isError,
    plan,
    planId,
    activeTabIndex,
    setActiveTabIndex,
    handleSelectPlan,
    handleSubmit,
    handleWhatsAppContact,
  };
};
