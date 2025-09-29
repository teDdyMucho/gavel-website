import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import { PowerOfAttorneyFormData } from '../../schemas/formSchema';
import { FloatingLabelInput } from '../FloatingLabelInput';

interface SuccessorAgentSectionProps {
  register: UseFormRegister<PowerOfAttorneyFormData>;
  errors: FieldErrors<PowerOfAttorneyFormData>;
}

export const SuccessorAgentSection: React.FC<SuccessorAgentSectionProps> = ({ register, errors }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="section-card"
    >
      <div className="flex items-center mb-8">
        <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-xl">
          <Users className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div className="ml-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Successor Agent Information
            <span className="ml-2 text-sm font-normal text-gray-500 dark:text-gray-400">(Optional)</span>
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Enter details of a backup agent who will act if your primary agent cannot
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FloatingLabelInput
          label="Successor Agent Name"
          name="successor_agent_name"
          register={register}
          error={errors.successor_agent_name}
        />
        
        <FloatingLabelInput
          label="Successor Agent Address"
          name="successor_agent_address"
          register={register}
          error={errors.successor_agent_address}
        />
      </div>
    </motion.div>
  );
};
