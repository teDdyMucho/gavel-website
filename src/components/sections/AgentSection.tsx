import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { motion } from 'framer-motion';
import { UserCheck } from 'lucide-react';
import { PowerOfAttorneyFormData } from '../../schemas/formSchema';
import { FloatingLabelInput } from '../FloatingLabelInput';

interface AgentSectionProps {
  register: UseFormRegister<PowerOfAttorneyFormData>;
  errors: FieldErrors<PowerOfAttorneyFormData>;
}

export const AgentSection: React.FC<AgentSectionProps> = ({ register, errors }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="section-card"
    >
      <div className="flex items-center mb-8">
        <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-xl">
          <UserCheck className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div className="ml-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Agent Information
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Enter the details of the person who will act on your behalf
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FloatingLabelInput
          label="Agent Full Name"
          name="agent_name"
          register={register}
          error={errors.agent_name}
          required
        />
        
        <FloatingLabelInput
          label="Agent Email"
          name="agent_email"
          type="email"
          register={register}
          error={errors.agent_email}
          required
        />
        
        <FloatingLabelInput
          label="Contact Information"
          name="agent_contact"
          register={register}
          error={errors.agent_contact}
          required
        />
      </div>
      
      <div className="mt-6">
        <FloatingLabelInput
          label="Agent Complete Address"
          name="agent_address"
          register={register}
          error={errors.agent_address}
          required
        />
      </div>
    </motion.div>
  );
};
