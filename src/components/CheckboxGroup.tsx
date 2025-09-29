import React from 'react';
import { UseFormRegister, FieldError, FieldErrors } from 'react-hook-form';
import { PowerOfAttorneyFormData } from '../schemas/formSchema';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface CheckboxGroupProps {
  label: string;
  name: keyof PowerOfAttorneyFormData;
  register: UseFormRegister<PowerOfAttorneyFormData>;
  error?: FieldError | FieldErrors;
  options: string[];
  required?: boolean;
}

export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
  label,
  name,
  register,
  error,
  options,
  required = false,
}) => {
  return (
    <div className="mb-6">
      <label className="form-label mb-3">
        {label} {required && <span className="text-error-500">*</span>}
      </label>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
        {options.map((option, index) => (
          <motion.div 
            key={option}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-center"
          >
            <input
              type="checkbox"
              id={`${name}-${option}`}
              value={option}
              {...register(name)}
              className="form-checkbox"
            />
            <label 
              htmlFor={`${name}-${option}`} 
              className={clsx(
                "ml-2 text-sm cursor-pointer select-none",
                "text-gray-700 dark:text-gray-300"
              )}
            >
              {option}
            </label>
          </motion.div>
        ))}
      </div>
      {typeof error === 'object' && error && 'message' in error && typeof error.message === 'string' ? (
        <p className="form-error mt-2">{error.message}</p>
      ) : null}
    </div>
  );
};
