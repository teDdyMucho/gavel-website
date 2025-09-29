import React from 'react';
import { UseFormRegister, FieldError } from 'react-hook-form';
import { PowerOfAttorneyFormData } from '../schemas/formSchema';

interface FormInputProps {
  label: string;
  name: keyof PowerOfAttorneyFormData;
  type?: 'text' | 'email' | 'date' | 'tel';
  register: UseFormRegister<PowerOfAttorneyFormData>;
  error?: FieldError;
  placeholder?: string;
  required?: boolean;
}

export const FormInput: React.FC<FormInputProps> = ({
  label,
  name,
  type = 'text',
  register,
  error,
  placeholder,
  required = false,
}) => {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="form-label">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={name}
        type={type}
        {...register(name)}
        className={`form-input ${error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}`}
        placeholder={placeholder}
      />
      {error && <p className="form-error">{error.message}</p>}
    </div>
  );
};
