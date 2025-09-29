import { z } from 'zod';

export const powerOfAttorneySchema = z.object({
  // Principal Information
  principal_name: z.string().min(1, 'Principal name is required'),
  principal_address: z.string().min(1, 'Principal address is required'),
  principal_date_of_birth: z.string().min(1, 'Date of birth is required'),
  principal_email: z.string().email('Invalid email address'),

  // Agent Information
  agent_name: z.string().min(1, 'Agent name is required'),
  agent_address: z.string().min(1, 'Agent address is required'),
  agent_contact: z.string().min(1, 'Agent contact is required'),
  agent_email: z.string().email('Invalid email address'),

  // Successor Agent Information
  successor_agent_name: z.string().optional(),
  successor_agent_address: z.string().optional(),

  // Authority and Special Instructions
  limited_authority_limitations: z.string().optional(),
  limited_authority_additional_powers: z.string().optional(),
  grant_authority: z.array(z.string()).min(1, 'At least one authority must be selected'),

  // Governing Law
  state_governing_law: z.string().min(1, 'Governing state is required'),

  // Witness Information
  witness_name_1: z.string().min(1, 'First witness name is required'),
  witness_address_1: z.string().min(1, 'First witness address is required'),
  witness_email_1: z.string().email('Invalid email address'),
  witness_name_2: z.string().min(1, 'Second witness name is required'),
  witness_address_2: z.string().min(1, 'Second witness address is required'),
  witness_email_2: z.string().email('Invalid email address'),

  // Notary Acknowledgment
  notary_state: z.string().min(1, 'Notary state is required'),
  notary_county: z.string().min(1, 'Notary county is required'),
  notary_day: z.string().min(1, 'Day is required'),
  notary_month: z.string().min(1, 'Month is required'),
  notary_appeared_name: z.string().min(1, 'Appeared name is required'),
  notary_public_signature: z.string().min(1, 'Notary signature is required'),
  notary_commission_expiration: z.string().min(1, 'Commission expiration is required'),
});

export type PowerOfAttorneyFormData = z.infer<typeof powerOfAttorneySchema>;

export const authorityOptions = [
  'Real Property Transaction',
  'Personal Property Transaction',
  'Banking & Financial Transaction',
  'Investment Transaction',
  'Business Operation',
  'Tax Matters',
  'Claims & Litigation',
  'Personal & Family Maintenance',
  'Government Benefits',
  'Retirement Accounts',
  'Insurance & Annuities',
  'Digital Assets',
  'Inheritance',
];

export const stateOptions = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
  'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa',
  'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan',
  'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire',
  'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio',
  'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
  'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia',
  'Wisconsin', 'Wyoming'
];
