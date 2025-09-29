import React from 'react';
import { UseFormRegister, FieldError } from 'react-hook-form';
import { PowerOfAttorneyFormData } from '../schemas/formSchema';

interface FormCheckboxGroupProps {
  label: string;
  name: keyof PowerOfAttorneyFormData;
  register: UseFormRegister<PowerOfAttorneyFormData>;
  error?: FieldError;
  options: string[];
  required?: boolean;
}

export const FormCheckboxGroup: React.FC<FormCheckboxGroupProps> = ({
  label,
  name,
  register,
  error,
  options,
  required = false,
}) => {
  return (
    <div className="mb-4">
      <label className="form-label">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
        {options.map((option) => (
          <label key={option} className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              value={option}
              {...register(name)}
              className="rounded border-gray-300 text-primary-600 shadow-sm focus:border-primary-300 focus:ring focus:ring-primary-200 focus:ring-opacity-50 dark:bg-gray-700 dark:border-gray-600"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">{option}</span>
          </label>
        ))}
      </div>
      {error && <p className="form-error">{error.message}</p>}
    </div>
  );
};
