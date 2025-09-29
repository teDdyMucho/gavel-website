import React from 'react';
import { UseFormRegister, FieldError } from 'react-hook-form';
import { PowerOfAttorneyFormData } from '../schemas/formSchema';

interface FormSelectProps {
  label: string;
  name: keyof PowerOfAttorneyFormData;
  register: UseFormRegister<PowerOfAttorneyFormData>;
  error?: FieldError;
  options: string[];
  placeholder?: string;
  required?: boolean;
}

export const FormSelect: React.FC<FormSelectProps> = ({
  label,
  name,
  register,
  error,
  options,
  placeholder = 'Select an option',
  required = false,
}) => {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="form-label">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        id={name}
        {...register(name)}
        className={`form-input ${error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}`}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <p className="form-error">{error.message}</p>}
    </div>
  );
};
