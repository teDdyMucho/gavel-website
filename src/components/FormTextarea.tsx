import React from 'react';
import { UseFormRegister, FieldError } from 'react-hook-form';
import { PowerOfAttorneyFormData } from '../schemas/formSchema';

interface FormTextareaProps {
  label: string;
  name: keyof PowerOfAttorneyFormData;
  register: UseFormRegister<PowerOfAttorneyFormData>;
  error?: FieldError;
  placeholder?: string;
  rows?: number;
  required?: boolean;
}

export const FormTextarea: React.FC<FormTextareaProps> = ({
  label,
  name,
  register,
  error,
  placeholder,
  rows = 4,
  required = false,
}) => {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="form-label">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <textarea
        id={name}
        {...register(name)}
        rows={rows}
        className={`form-input resize-vertical ${error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}`}
        placeholder={placeholder}
      />
      {error && <p className="form-error">{error.message}</p>}
    </div>
  );
};
