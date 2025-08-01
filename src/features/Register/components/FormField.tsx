import React from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';

import { classNames } from 'primereact/utils';

interface FormFieldProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  control: Control<T>;
  children: React.ReactElement<unknown>;
}

export default function FormField<T extends FieldValues>({
  name,
  label,
  control,
  children,
}: FormFieldProps<T>) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-base font-bold text-slate-600">
        {label}
      </label>
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => {
          const childProps = {
            id: field.name,
            value: field.value,
            onChange: field.onChange,
            onBlur: field.onBlur,
            name: field.name,
            className: classNames(
              (children.props as { className?: string }).className,
              {
                'p-invalid': fieldState.error,
              }
            ),
          };
          return (
            <>
              {React.cloneElement(children, childProps)}
              {fieldState.error && (
                <small className="text-red-500">
                  {fieldState.error.message}
                </small>
              )}
            </>
          );
        }}
      />
    </div>
  );
}
