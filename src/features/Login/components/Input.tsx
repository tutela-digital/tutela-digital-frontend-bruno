import { twMerge } from "tailwind-merge";
import React, { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> { }

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...rest }, ref) => {
    return (
      <input
        ref={ref}
        className={twMerge(
          'bg-white flex items-center p-3 rounded-full w-96 my-2 px-5 font-semibold disabled:opacity-50 shadow-lg border-2',
          className
        )}
        {...rest}
      />
    );
  }
);

Input.displayName = 'Input';

export default Input;