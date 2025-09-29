import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { useToast } from './components/Toast';
import { extractUrls } from './utils/urlUtils';
import { UrlButton } from './components/UrlButton';
import { ThemeProvider } from './contexts/ThemeContext';
import { ThemeToggle } from './components/ThemeToggle';
import { FormWizard } from './components/FormWizard';
import { PrincipalSection } from './components/sections/PrincipalSection';
import { AgentSection } from './components/sections/AgentSection';
import { SuccessorAgentSection } from './components/sections/SuccessorAgentSection';
import { AuthoritySection } from './components/sections/AuthoritySection';
import { GoverningLawSection } from './components/sections/GoverningLawSection';
import { WitnessSection } from './components/sections/WitnessSection';
import { NotarySection } from './components/sections/NotarySection';
import { FormSummary } from './components/sections/FormSummary';
import { powerOfAttorneySchema, PowerOfAttorneyFormData } from './schemas/formSchema';

const PowerOfAttorneyForm: React.FC = () => {
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [isSubmittingForm, setIsSubmittingForm] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [webhookResponse, setWebhookResponse] = useState<any>(null);
  const [responseUrls, setResponseUrls] = useState<string[]>([]);
  const { ToastContainer } = useToast();
  
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
    setValue,
    getValues,
  } = useForm<PowerOfAttorneyFormData>({
    resolver: zodResolver(powerOfAttorneySchema),
    mode: 'onChange',
  });

  const watchedValues = watch();

  // Save form state to localStorage
  useEffect(() => {
    const subscription = watch((value) => {
      localStorage.setItem('powerOfAttorneyForm', JSON.stringify(value));
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  // Load form state from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('powerOfAttorneyForm');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        Object.keys(parsedData).forEach((key) => {
          if (parsedData[key] !== undefined && parsedData[key] !== '') {
            setValue(key as keyof PowerOfAttorneyFormData, parsedData[key]);
          }
        });
      } catch (error) {
        console.error('Error loading saved form data:', error);
      }
    }
  }, [setValue]);

  // Extract URLs when webhook response changes
  useEffect(() => {
    if (webhookResponse) {
      const urls = extractUrls(webhookResponse);
      setResponseUrls(urls);
    }
  }, [webhookResponse]);

  const onSubmit = async (data: PowerOfAttorneyFormData) => {
    setIsSubmittingForm(true);
    setSubmitError(null);
    setWebhookResponse(null);
    setResponseUrls([]);
    
    try {
      // Send data to webhook URL
      const response = await fetch('https://primary-production-6722.up.railway.app/webhook/gavel-web', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      
      // Parse the response data
      const responseData = await response.json();
      console.log('Webhook response:', responseData);
      
      // Store the response data
      setWebhookResponse(responseData);
      
      console.log('Power of Attorney Form Submitted:', data);
      
      // Show success message
      setIsSubmitSuccess(true);
      
      // Clear localStorage after successful submission
      localStorage.removeItem('powerOfAttorneyForm');
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitError(error instanceof Error ? error.message : 'There was an error submitting the form');
    } finally {
      setIsSubmittingForm(false);
    }
  };

  const errorCount = Object.keys(errors).length;
  const completedFields = Object.values(watchedValues).filter(value => 
    value !== undefined && value !== '' && (Array.isArray(value) ? value.length > 0 : true)
  ).length;
  const totalFields = Object.keys(powerOfAttorneySchema.shape).length;
  const completionPercentage = Math.round((completedFields / totalFields) * 100);

  const formSteps = [
    {
      id: 'principal',
      title: 'Principal Information',
      component: <PrincipalSection register={register} errors={errors} />
    },
    {
      id: 'agent',
      title: 'Agent Information',
      component: <AgentSection register={register} errors={errors} />
    },
    {
      id: 'successor',
      title: 'Successor Agent',
      component: <SuccessorAgentSection register={register} errors={errors} />
    },
    {
      id: 'authority',
      title: 'Authority & Powers',
      component: <AuthoritySection register={register} errors={errors} />
    },
    {
      id: 'governing-law',
      title: 'Governing Law',
      component: <GoverningLawSection register={register} errors={errors} />
    },
    {
      id: 'witnesses',
      title: 'Witness Information',
      component: <WitnessSection register={register} errors={errors} />
    },
    {
      id: 'notary',
      title: 'Notary Acknowledgment',
      component: <NotarySection register={register} errors={errors} />
    },
    {
      id: 'review',
      title: 'Review & Submit',
      component: <FormSummary data={getValues()} />
    }
  ];

  return (
    <div className="min-h-screen bg-gavel bg-full-page transition-colors duration-300">
      <ToastContainer />
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8 content-overlay"
        >
          <div className="flex items-center">
            <div className="bg-primary-600 p-3 rounded-xl text-white mr-4">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Power of Attorney Form
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Complete all sections to create your Power of Attorney document
              </p>
            </div>
          </div>
          <ThemeToggle />
        </motion.div>

        {/* Progress Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8 p-4 content-overlay"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Form Progress
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {completedFields}/{totalFields} fields completed
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div
              className="bg-primary-600 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center">
              {errorCount > 0 ? (
                <div className="flex items-center text-error-600 dark:text-error-500">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  <span className="text-sm font-medium">{errorCount} field(s) need attention</span>
                </div>
              ) : (
                <div className="flex items-center text-success-600 dark:text-success-500">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  <span className="text-sm font-medium">Looking good!</span>
                </div>
              )}
            </div>
            <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
              {completionPercentage}% Complete
            </span>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {isSubmitSuccess ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 flex items-center justify-center z-50 p-4"
            >
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                className="absolute inset-0 bg-black"
                onClick={() => window.location.reload()}
              />
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="content-overlay rounded-2xl p-8 text-center max-w-2xl mx-auto relative z-10"
              >
                <div className="bg-success-50 dark:bg-success-600/20 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-12 h-12 text-success-600 dark:text-success-500" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  Thank You!
                </h2>
                <h3 className="text-xl font-medium text-gray-800 dark:text-gray-100 mb-2">
                  Your Form Has Been Submitted Successfully
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Your Power of Attorney form has been submitted to our system. You will receive a confirmation email shortly with further instructions.
                </p>
                
                {/* Response section removed as requested */}
                
                {/* URL Buttons Section */}
                {responseUrls.length > 0 && (
                  <div className="mb-8 bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border-2 border-blue-100 dark:border-blue-800/30">
                    <h4 className="font-semibold text-lg text-gray-800 dark:text-gray-100 mb-4 text-center">Your Document Links</h4>
                    <div className="flex flex-col gap-4">
                      {responseUrls.map((url, index) => (
                        <UrlButton key={index} url={url} className="text-lg py-3" />
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => window.location.reload()}
                    className="btn btn-primary btn-lg"
                  >
                    Create Another Form
                  </button>
                  <button
                    onClick={() => window.location.href = '/'}
                    className="btn btn-secondary btn-lg"
                  >
                    Return to Homepage
                  </button>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                {submitError && (
                  <div className="bg-error-50 dark:bg-error-600/20 text-error-600 dark:text-error-500 p-4 rounded-lg mb-6">
                    <p className="font-medium">Error: {submitError}</p>
                    <p className="text-sm mt-1">Please try again or contact support if the issue persists.</p>
                  </div>
                )}
                
                <FormWizard 
                  steps={formSteps}
                  onComplete={handleSubmit(onSubmit)}
                  isValid={isValid}
                  isSubmitting={isSubmittingForm}
                />
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 text-sm content-overlay py-4"
        >
          <p>
            This form is automatically saved to your browser's local storage.
            Your data will be preserved if you need to return later.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <PowerOfAttorneyForm />
    </ThemeProvider>
  );
}

export default App;