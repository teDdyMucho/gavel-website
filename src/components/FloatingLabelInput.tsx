import React from 'react';
import { UseFormRegister, FieldError } from 'react-hook-form';
import { PowerOfAttorneyFormData } from '../schemas/formSchema';
import clsx from 'clsx';

interface FloatingLabelInputProps {
  label: string;
  name: keyof PowerOfAttorneyFormData;
  type?: 'text' | 'email' | 'date' | 'tel';
  register: UseFormRegister<PowerOfAttorneyFormData>;
  error?: FieldError;
  required?: boolean;
}

export const FloatingLabelInput: React.FC<FloatingLabelInputProps> = ({
  label,
  name,
  type = 'text',
  register,
  error,
  required = false,
}) => {
  return (
    <div className="form-group">
      <input
        id={name}
        type={type}
        placeholder=" "
        {...register(name)}
        className={clsx(
          'form-input',
          error ? 'border-error-500 focus:ring-error-500 focus:border-error-500' : '',
          type === 'date' ? 'pt-4' : ''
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
