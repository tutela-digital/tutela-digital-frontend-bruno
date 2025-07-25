import { useState } from 'react';

import { useToast } from '@/shared/hooks/use-toast';

import { Plan } from '../types';
import { validatePlanSelection } from '../validators';

import useGetPlans from './useGetPlans';
import useWizard from './useWizard';

export const usePlanSelection = () => {
  const { toast } = useToast();
  const { data: planGroups, isLoading, error } = useGetPlans();
  const { gotToNextStep, setPlanId, planId, setPlan, plan } = useWizard();
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  // Handler: Seleciona plano
  const handleSelectPlan = (selectedPlan: Plan) => {
    setPlan(selectedPlan);
    setPlanId(selectedPlan.id);
  };

  // Handler: Submete seleção
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validatePlanSelection(planId);
    if (!validation.valid) {
      toast({
        title: validation.title,
        description: validation.description,
        variant: 'destructive',
      });
      return;
    }
    gotToNextStep();
  };

  // Handler: Contato WhatsApp
  const handleWhatsAppContact = () => {
    const message = encodeURIComponent(
      'Olá! Gostaria de saber mais sobre os planos da Tutela Digital.'
    );
    window.open(`https://wa.me/5531975460050?text=${message}`, '_blank');
  };

  // Trata erro na query
  if (error) {
    toast({
      title: 'Erro ao carregar planos',
      description: 'Tente novamente mais tarde',
      variant: 'destructive',
    });
  }

  return {
    planGroups,
    isLoading,
    error,
    plan,
    planId,
    activeTabIndex,
    setActiveTabIndex,
    handleSelectPlan,
    handleSubmit,
    handleWhatsAppContact,
  };
};
