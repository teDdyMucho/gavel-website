import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { PowerOfAttorneyFormData, authorityOptions } from '../../schemas/formSchema';
import { FloatingLabelTextarea } from '../FloatingLabelTextarea';
import { CheckboxGroup } from '../CheckboxGroup';

interface AuthoritySectionProps {
  register: UseFormRegister<PowerOfAttorneyFormData>;
  errors: FieldErrors<PowerOfAttorneyFormData>;
}

export const AuthoritySection: React.FC<AuthoritySectionProps> = ({ register, errors }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="section-card"
    >
      <div className="flex items-center mb-8">
        <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-xl">
          <Shield className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div className="ml-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Authority and Special Instructions
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Select the powers you want to grant to your agent
          </p>
        </div>
      </div>
      
      <div className="mb-8">
        <CheckboxGroup
          label="Grant Authority For"
          name="grant_authority"
          register={register}
          error={Array.isArray(errors.grant_authority) ? undefined : (errors.grant_authority as any)}
          options={authorityOptions}
          required
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <FloatingLabelTextarea
          label="Authority Limitations"
          name="limited_authority_limitations"
          register={register}
          error={errors.limited_authority_limitations}
          rows={4}
        />
        
        <FloatingLabelTextarea
          label="Additional Powers"
          name="limited_authority_additional_powers"
          register={register}
          error={errors.limited_authority_additional_powers}
          rows={4}
        />
      </div>
    </motion.div>
  );
};
