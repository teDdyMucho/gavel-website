import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Stamp } from 'lucide-react';
import { PowerOfAttorneyFormData, stateOptions } from '../../schemas/formSchema';
import { FloatingLabelInput } from '../FloatingLabelInput';
import { FloatingLabelSelect } from '../FloatingLabelSelect';

interface NotarySectionProps {
  register: UseFormRegister<PowerOfAttorneyFormData>;
  errors: FieldErrors<PowerOfAttorneyFormData>;
}

export const NotarySection: React.FC<NotarySectionProps> = ({ register, errors }) => {
  const monthOptions = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="section-card"
    >
      <div className="flex items-center mb-8">
        <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-xl">
          <Stamp className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div className="ml-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Notary Acknowledgment
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Enter notary information for document authentication
          </p>
        </div>
      </div>
      
      <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FloatingLabelSelect
            label="Notary State"
            name="notary_state"
            register={register}
            error={errors.notary_state}
            options={stateOptions}
            required
          />
          
          <FloatingLabelInput
            label="Notary County"
            name="notary_county"
            register={register}
            error={errors.notary_county}
            required
          />
          
          <FloatingLabelInput
            label="Day"
            name="notary_day"
            register={register}
            error={errors.notary_day}
            required
          />
          
          <FloatingLabelSelect
            label="Month"
            name="notary_month"
            register={register}
            error={errors.notary_month}
            options={monthOptions}
            required
          />
          
          <FloatingLabelInput
            label="Appeared Name"
            name="notary_appeared_name"
            register={register}
            error={errors.notary_appeared_name}
            required
          />
          
          <FloatingLabelInput
            label="Commission Expiration"
            name="notary_commission_expiration"
            type="date"
            register={register}
            error={errors.notary_commission_expiration}
            required
          />
        </div>
        
        <div className="mt-6">
          <FloatingLabelInput
            label="Notary Public Signature"
            name="notary_public_signature"
            register={register}
            error={errors.notary_public_signature}
            required
          />
        </div>
      </div>
    </motion.div>
  );
};
