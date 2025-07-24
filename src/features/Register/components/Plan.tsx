import { usePlanSelection } from '../hooks/usePlanSelection';
import { Step } from '../hooks/useWizard';

import { PlanHeader } from './PlanHeader';
import { PlanStatus } from './PlanStatus';
import { PlanSummary } from './PlanSummary';
import { PlanTabs } from './PlanTabs';
import { WhatsAppContact } from './WhatsAppContact';

export default function PlanStep() {
  const {
    planGroups,
    isLoading,
    plan,
    planId,
    activeTabIndex,
    setActiveTabIndex,
    handleSelectPlan,
    handleSubmit,
    handleWhatsAppContact,
  } = usePlanSelection();

  const isEmpty = !planGroups || planGroups.length === 0;
  const showStatus = isLoading || isEmpty;

  if (showStatus) {
    return <PlanStatus isLoading={isLoading} isEmpty={isEmpty} />;
  }

  return (
    <form id={Step.PLANO} onSubmit={handleSubmit}>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <PlanHeader
          title="Escolha seu Plano"
          subtitle="Selecione o plano que melhor atende às suas necessidades"
        />

        <PlanTabs
          planGroups={planGroups}
          activeTabIndex={activeTabIndex}
          planId={planId}
          onTabChange={setActiveTabIndex}
          onSelectPlan={handleSelectPlan}
        />

        <WhatsAppContact onContact={handleWhatsAppContact} />

        {plan && <PlanSummary plan={plan} planGroups={planGroups} />}
      </div>
    </form>
  );
}
