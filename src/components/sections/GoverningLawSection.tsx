import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Scale } from 'lucide-react';
import { PowerOfAttorneyFormData, stateOptions } from '../../schemas/formSchema';
import { FloatingLabelSelect } from '../FloatingLabelSelect';

interface GoverningLawSectionProps {
  register: UseFormRegister<PowerOfAttorneyFormData>;
  errors: FieldErrors<PowerOfAttorneyFormData>;
}

export const GoverningLawSection: React.FC<GoverningLawSectionProps> = ({ register, errors }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="section-card"
    >
      <div className="flex items-center mb-8">
        <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-xl">
          <Scale className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div className="ml-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Governing Law
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Select the state whose laws will govern this document
          </p>
        </div>
      </div>
      
      <div className="max-w-md mx-auto">
        <FloatingLabelSelect
          label="State Governing Law"
          name="state_governing_law"
          register={register}
          error={errors.state_governing_law}
          options={stateOptions}
          required
        />
      </div>
    </motion.div>
  );
};
