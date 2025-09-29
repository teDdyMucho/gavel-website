import React from 'react';
import { motion } from 'framer-motion';
import { FileCheck } from 'lucide-react';
import { PowerOfAttorneyFormData } from '../../schemas/formSchema';

interface FormSummaryProps {
  data: PowerOfAttorneyFormData;
}

export const FormSummary: React.FC<FormSummaryProps> = ({ data }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="section-card"
    >
      <div className="flex items-center mb-8">
        <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-xl">
          <FileCheck className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div className="ml-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Review Your Information
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Please verify all details before submitting
          </p>
        </div>
      </div>

      <div className="space-y-8">
        {/* Principal Information */}
        <SummarySection title="Principal Information">
          <SummaryItem label="Name" value={data.principal_name} />
          <SummaryItem label="Email" value={data.principal_email} />
          <SummaryItem label="Date of Birth" value={data.principal_date_of_birth} />
          <SummaryItem label="Address" value={data.principal_address} />
        </SummarySection>

        {/* Agent Information */}
        <SummarySection title="Agent Information">
          <SummaryItem label="Name" value={data.agent_name} />
          <SummaryItem label="Email" value={data.agent_email} />
          <SummaryItem label="Contact" value={data.agent_contact} />
          <SummaryItem label="Address" value={data.agent_address} />
        </SummarySection>

        {/* Successor Agent Information */}
        {(data.successor_agent_name || data.successor_agent_address) && (
          <SummarySection title="Successor Agent Information">
            <SummaryItem label="Name" value={data.successor_agent_name || 'Not provided'} />
            <SummaryItem label="Address" value={data.successor_agent_address || 'Not provided'} />
          </SummarySection>
        )}

        {/* Authority */}
        <SummarySection title="Authority and Special Instructions">
          <SummaryItem 
            label="Granted Authority" 
            value={
              <ul className="list-disc pl-5 space-y-1">
                {data.grant_authority.map((authority) => (
                  <li key={authority}>{authority}</li>
                ))}
              </ul>
            } 
          />
          {data.limited_authority_limitations && (
            <SummaryItem 
              label="Limitations" 
              value={data.limited_authority_limitations} 
            />
          )}
          {data.limited_authority_additional_powers && (
            <SummaryItem 
              label="Additional Powers" 
              value={data.limited_authority_additional_powers} 
            />
          )}
        </SummarySection>

        {/* Governing Law */}
        <SummarySection title="Governing Law">
          <SummaryItem label="State" value={data.state_governing_law} />
        </SummarySection>

        {/* Witness Information */}
        <SummarySection title="Witness Information">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-medium text-gray-800 dark:text-gray-200">First Witness</h4>
              <SummaryItem label="Name" value={data.witness_name_1} />
              <SummaryItem label="Email" value={data.witness_email_1} />
              <SummaryItem label="Address" value={data.witness_address_1} />
            </div>
            <div className="space-y-3">
              <h4 className="font-medium text-gray-800 dark:text-gray-200">Second Witness</h4>
              <SummaryItem label="Name" value={data.witness_name_2} />
              <SummaryItem label="Email" value={data.witness_email_2} />
              <SummaryItem label="Address" value={data.witness_address_2} />
            </div>
          </div>
        </SummarySection>

        {/* Notary Information */}
        <SummarySection title="Notary Information">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SummaryItem label="State" value={data.notary_state} />
            <SummaryItem label="County" value={data.notary_county} />
            <SummaryItem label="Date" value={`${data.notary_month} ${data.notary_day}`} />
            <SummaryItem label="Appeared Name" value={data.notary_appeared_name} />
            <SummaryItem label="Commission Expiration" value={data.notary_commission_expiration} />
          </div>
        </SummarySection>
      </div>
    </motion.div>
  );
};

interface SummarySectionProps {
  title: string;
  children: React.ReactNode;
}

const SummarySection: React.FC<SummarySectionProps> = ({ title, children }) => {
  return (
    <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
      <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
        {title}
      </h3>
      <div className="space-y-3">
        {children}
      </div>
    </div>
  );
};

interface SummaryItemProps {
  label: string;
  value: React.ReactNode | string;
}

const SummaryItem: React.FC<SummaryItemProps> = ({ label, value }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start">
      <div className="text-sm font-medium text-gray-500 dark:text-gray-400 sm:w-1/3">
        {label}:
      </div>
      <div className="text-sm text-gray-800 dark:text-gray-200 sm:w-2/3">
        {value}
      </div>
    </div>
  );
};
