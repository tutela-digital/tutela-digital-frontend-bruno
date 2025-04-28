import { ReactNode } from 'react';

interface InstallationStepProps {
  stepNumber: number;
  title: string;
  children: ReactNode;
}

export const InstallationStep = ({
  stepNumber,
  title,
  children,
}: InstallationStepProps) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3 mb-2">
        <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary text-white text-lg font-medium rounded-full">
          {stepNumber}
        </span>
        <span className="font-medium">{title}</span>
      </div>
      {children}
    </div>
  );
};
