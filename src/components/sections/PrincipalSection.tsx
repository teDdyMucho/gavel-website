import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { PowerOfAttorneyFormData } from '../../schemas/formSchema';
import { FloatingLabelInput } from '../FloatingLabelInput';

interface PrincipalSectionProps {
  register: UseFormRegister<PowerOfAttorneyFormData>;
  errors: FieldErrors<PowerOfAttorneyFormData>;
}

export const PrincipalSection: React.FC<PrincipalSectionProps> = ({ register, errors }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="section-card"
    >
      <div className="flex items-center mb-8">
        <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-xl">
          <User className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div className="ml-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Principal Information
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Enter the details of the person granting power of attorney
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FloatingLabelInput
          label="Full Name"
          name="principal_name"
          register={register}
          error={errors.principal_name}
          required
        />
        
        <FloatingLabelInput
          label="Email Address"
          name="principal_email"
          type="email"
          register={register}
          error={errors.principal_email}
          required
        />
        
        <FloatingLabelInput
          label="Date of Birth"
          name="principal_date_of_birth"
          type="date"
          register={register}
          error={errors.principal_date_of_birth}
          required
        />
      </div>
      
      <div className="mt-6">
        <FloatingLabelInput
          label="Complete Address"
          name="principal_address"
          register={register}
          error={errors.principal_address}
          required
        />
      </div>
    </motion.div>
  );
};
