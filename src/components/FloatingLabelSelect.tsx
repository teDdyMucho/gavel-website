import React from 'react';
import { UseFormRegister, FieldError } from 'react-hook-form';
import { PowerOfAttorneyFormData } from '../schemas/formSchema';
import clsx from 'clsx';

interface FloatingLabelSelectProps {
  label: string;
  name: keyof PowerOfAttorneyFormData;
  register: UseFormRegister<PowerOfAttorneyFormData>;
  error?: FieldError;
  options: string[];
  required?: boolean;
}

export const FloatingLabelSelect: React.FC<FloatingLabelSelectProps> = ({
  label,
  name,
  register,
  error,
  options,
  required = false,
}) => {
  return (
    <div className="form-group">
      <select
        id={name}
        {...register(name)}
        className={clsx(
          'form-select',
          error ? 'border-error-500 focus:ring-error-500 focus:border-error-500' : ''
        )}
      >
        <option value=""></option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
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
