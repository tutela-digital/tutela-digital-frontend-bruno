import { Steps } from 'primereact/steps';

import useWizard, { steps } from '../hooks/useWizard';

// TODO: Ver possibilidade de customizar os steps

export default function WizardMenu() {
  const { step } = useWizard();

  const items = steps.map(({ label, description }) => ({
    label: label,
    description: description,
  }));

  return (
    <Steps
      model={items}
      readOnly={true}
      activeIndex={steps.findIndex(s => s.value === step)}
    />
  );
}
