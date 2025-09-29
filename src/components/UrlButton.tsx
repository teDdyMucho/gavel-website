import React from 'react';
import { getUrlLabel, formatUrlForDisplay } from '../utils/urlUtils';
import { ExternalLink } from 'lucide-react';

interface UrlButtonProps {
  url: string;
  customLabel?: string;
  className?: string;
}

export const UrlButton: React.FC<UrlButtonProps> = ({ url, customLabel, className }) => {
  const label = customLabel || getUrlLabel(url);
  
  return (
    <a 
      href={url} 
      target="_blank" 
      rel="noopener noreferrer"
      className={`flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 ${className || ''}`}
    >
      <span>{label}</span>
      <ExternalLink className="w-4 h-4" />
    </a>
  );
};

export const UrlButtonSmall: React.FC<UrlButtonProps> = ({ url, customLabel, className }) => {
  const label = customLabel || formatUrlForDisplay(url);
  
  return (
    <a 
      href={url} 
      target="_blank" 
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 hover:bg-primary-100 dark:hover:bg-primary-800/40 text-sm py-1 px-2 rounded transition-colors duration-200 ${className || ''}`}
    >
      <span>{label}</span>
      <ExternalLink className="w-3 h-3" />
    </a>
  );
};
