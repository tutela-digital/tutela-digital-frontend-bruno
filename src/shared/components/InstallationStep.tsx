import { Button } from 'primereact/button';

interface InstallationStepProps {
  stepNumber: number;
  text: string;
  buttonOptions?: {
    label: string;
    icon: string;
    onClick: () => void;
  };
}

export function InstallationStep({ stepNumber, text, buttonOptions }: InstallationStepProps) {
  return (
    <li className="flex items-center gap-2">
      <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary text-white">
        {stepNumber}
      </span>
      {buttonOptions ? (
        <Button
          label={buttonOptions.label}
          icon={buttonOptions.icon}
          onClick={buttonOptions.onClick}
          link
          className="h-1 px-0 text-slate-600"
          iconPos="right"
        />
      ) : (
        <span dangerouslySetInnerHTML={{ __html: text }} />
      )}
    </li>
  );
}