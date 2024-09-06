import { twMerge } from "tailwind-merge";
import React, { forwardRef } from "react";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: Array<{ value: string | number; label: string }>;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, options, ...rest }, ref) => {
    return (
      <select
        ref={ref}
        className={twMerge(
          'bg-white flex items-center p-3 rounded-full w-96 my-2 px-5 font-semibold disabled:opacity-50 shadow-lg border-2',
          className
        )}
        {...rest}
      >
        <option value="" disabled selected>
          Selecione uma opção
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  }
);

Select.displayName = 'Select';

export default Select;