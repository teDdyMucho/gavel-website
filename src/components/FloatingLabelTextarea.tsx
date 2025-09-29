import React from 'react';
import { UseFormRegister, FieldError } from 'react-hook-form';
import { PowerOfAttorneyFormData } from '../schemas/formSchema';
import clsx from 'clsx';

interface FloatingLabelTextareaProps {
  label: string;
  name: keyof PowerOfAttorneyFormData;
  register: UseFormRegister<PowerOfAttorneyFormData>;
  error?: FieldError;
  rows?: number;
  required?: boolean;
}

export const FloatingLabelTextarea: React.FC<FloatingLabelTextareaProps> = ({
  label,
  name,
  register,
  error,
  rows = 4,
  required = false,
}) => {
  return (
    <div className="form-group">
      <textarea
        id={name}
        placeholder=" "
        {...register(name)}
        rows={rows}
        className={clsx(
          'form-textarea',
          error ? 'border-error-500 focus:ring-error-500 focus:border-error-500' : ''
        )}
      />
      <label 
        htmlFor={name} 
        className="floating-label"
      >
        {label} {required && <span className="text-error-500">*</span>}
      </label>
      {error && <p className="form-error">{error.message}</p>}
    </div>
  );
};
