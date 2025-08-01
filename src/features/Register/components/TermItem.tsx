import { Control, Controller } from 'react-hook-form';

import { Checkbox } from 'primereact/checkbox';

interface TermItemProps {
  control: Control<any>;
  index: number;
  label: string;
  isDisabled: boolean;
  onContainerClick: () => void;
}

export function TermItem({ control, index, label, isDisabled, onContainerClick }: TermItemProps) {
  return (
    <div
      className="flex items-center gap-4 p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors duration-200"
      onClick={onContainerClick}
    >
      <div className="flex items-center justify-center gap-4 w-full px-4">
        <Controller
          name={`termos.${index}.value`}
          control={control}
          render={({ field }) => (
            <Checkbox
              inputId={`termo-${index}`}
              checked={field.value || false}
              onChange={e => field.onChange(e.checked || false)}
              disabled={isDisabled}
              className="w-5 h-5"
            />
          )}
        />
        <label
          htmlFor={`termo-${index}`}
          className="text-slate-700 text-sm font-medium cursor-pointer m-0"
        >
          {label}
        </label>
      </div>
    </div>
  );
}
