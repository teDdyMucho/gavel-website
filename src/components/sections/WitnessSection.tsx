import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';
import { PowerOfAttorneyFormData } from '../../schemas/formSchema';
import { FloatingLabelInput } from '../FloatingLabelInput';

interface WitnessSectionProps {
  register: UseFormRegister<PowerOfAttorneyFormData>;
  errors: FieldErrors<PowerOfAttorneyFormData>;
}

export const WitnessSection: React.FC<WitnessSectionProps> = ({ register, errors }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="section-card"
    >
      <div className="flex items-center mb-8">
        <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-xl">
          <Eye className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div className="ml-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Witness Information
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Two witnesses are required to validate this document
          </p>
        </div>
      </div>
      
      <div className="space-y-10">
        <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-6 flex items-center">
            <span className="bg-primary-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-2">1</span>
            First Witness
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FloatingLabelInput
              label="Witness Name"
              name="witness_name_1"
              register={register}
              error={errors.witness_name_1}
              required
            />
            
            <FloatingLabelInput
              label="Witness Email"
              name="witness_email_1"
              type="email"
              register={register}
              error={errors.witness_email_1}
              required
            />
          </div>
          
          <div className="mt-6">
            <FloatingLabelInput
              label="Witness Address"
              name="witness_address_1"
              register={register}
              error={errors.witness_address_1}
              required
            />
          </div>
        </div>
        
        <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-6 flex items-center">
            <span className="bg-primary-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-2">2</span>
            Second Witness
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FloatingLabelInput
              label="Witness Name"
              name="witness_name_2"
              register={register}
              error={errors.witness_name_2}
              required
            />
            
            <FloatingLabelInput
              label="Witness Email"
              name="witness_email_2"
              type="email"
              register={register}
              error={errors.witness_email_2}
              required
            />
          </div>
          
          <div className="mt-6">
            <FloatingLabelInput
              label="Witness Address"
              name="witness_address_2"
              register={register}
              error={errors.witness_address_2}
              required
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
