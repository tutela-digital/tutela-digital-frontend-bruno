import { twMerge } from "tailwind-merge";
import React, { forwardRef } from "react";
import InputMask from 'react-input-mask';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  mask?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, mask, ...rest }, ref) => {
    const inputClasses = twMerge(
      'bg-white flex items-center p-3 rounded-full w-96 my-2 px-5 font-semibold disabled:opacity-50 shadow-lg border-2',
      className
    );

    if (mask) {
      return (
        <InputMask
          mask={mask}
          className={inputClasses}
          {...rest}
        />
      );
    }

    return (
      <input
        ref={ref}
        className={inputClasses}
        {...rest}
      />
    );
  }
);

Input.displayName = 'Input';

export default Input;