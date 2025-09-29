import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import clsx from 'clsx';

interface FormWizardProps {
  steps: {
    id: string;
    title: string;
    component: React.ReactNode;
  }[];
  onComplete: () => void;
  isValid: boolean;
  isSubmitting: boolean;
}

export const FormWizard: React.FC<FormWizardProps> = ({
  steps,
  // onComplete is passed but not used directly in this component
  // it's handled by the form's onSubmit
  onComplete: _,
  isValid,
  isSubmitting,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  
  const goToNextStep = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  
  const goToPreviousStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  
  const isLastStep = currentStepIndex === steps.length - 1;
  const currentStep = steps[currentStepIndex];
  
  return (
    <div className="space-y-8">
      {/* Step Indicator */}
      <div className="mb-8 content-overlay">
        <div className="step-indicator">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div
                className={clsx(
                  'step-circle',
                  index < currentStepIndex
                    ? 'step-circle-completed'
                    : index === currentStepIndex
                    ? 'step-circle-active'
                    : 'step-circle-inactive'
                )}
                onClick={() => index <= currentStepIndex && setCurrentStepIndex(index)}
                role={index <= currentStepIndex ? 'button' : undefined}
                tabIndex={index <= currentStepIndex ? 0 : undefined}
              >
                {index < currentStepIndex ? (
                  <Check className="w-4 h-4" />
                ) : (
                  index + 1
                )}
              </div>
              
              {index < steps.length - 1 && (
                <div
                  className={clsx(
                    'step-line',
                    index < currentStepIndex ? 'step-line-active' : 'step-line-inactive'
                  )}
                />
              )}
            </React.Fragment>
          ))}
        </div>
        
        <div className="text-center mt-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            {currentStep.title}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Step {currentStepIndex + 1} of {steps.length}
          </p>
        </div>
      </div>
      
      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="content-overlay p-6"
        >
          {currentStep.component}
        </motion.div>
      </AnimatePresence>
      
      {/* Navigation Buttons */}
      <div className="flex justify-between pt-8 content-overlay p-4">
        <button
          type="button"
          onClick={goToPreviousStep}
          className={clsx(
            'btn btn-secondary',
            currentStepIndex === 0 ? 'invisible' : ''
          )}
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Previous
        </button>
        
        {isLastStep ? (
          <button
            type="submit"
            disabled={isSubmitting || !isValid}
            className={clsx(
              'btn btn-primary btn-lg',
              (isSubmitting || !isValid) ? 'opacity-70 cursor-not-allowed' : ''
            )}
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                Submitting...
              </>
            ) : (
              <>
                Submit Form
                <Check className="w-5 h-5 ml-2" />
              </>
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={goToNextStep}
            className="btn btn-primary"
          >
            Next
            <ChevronRight className="w-5 h-5 ml-1" />
          </button>
        )}
      </div>
    </div>
  );
};
