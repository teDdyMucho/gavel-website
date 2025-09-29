/**
 * Extracts URLs from a string or object
 * @param data - The data to extract URLs from (string or object)
 * @returns Array of extracted URLs
 */
export const extractUrls = (data: any): string[] => {
  // If data is null or undefined, return empty array
  if (!data) return [];

  // Convert data to string if it's an object
  const text = typeof data === 'string' ? data : JSON.stringify(data);
  
  // Regular expression to match URLs
  // This regex matches http/https URLs
  const urlRegex = /(https?:\/\/[^\s"]+)/g;
  
  // Find all matches
  const matches = text.match(urlRegex);
  
  // Return matches or empty array if no matches
  return matches || [];
};

/**
 * Formats a URL for display by removing protocol and trailing slashes
 * @param url - The URL to format
 * @returns Formatted URL for display
 */
export const formatUrlForDisplay = (url: string): string => {
  // Remove protocol (http://, https://)
  let formatted = url.replace(/^https?:\/\//, '');
  
  // Remove trailing slash if present
  formatted = formatted.replace(/\/$/, '');
  
  // Truncate if too long
  if (formatted.length > 40) {
    formatted = formatted.substring(0, 37) + '...';
  }
  
  return formatted;
};

/**
 * Gets a label for a URL based on its domain and path
 * @param url - The URL to get a label for
 * @returns A user-friendly label for the URL
 */
export const getUrlLabel = (url: string): string => {
  try {
    const urlObj = new URL(url);
    const hostname = urlObj.hostname;
    
    // Check for common services and create appropriate labels
    if (hostname.includes('gavel.io')) {
      return 'View Gavel Document';
    }
    if (hostname.includes('solutions.gavel.io')) {
      return 'View Gavel Solution';
    }
    if (hostname.includes('docs.google.com')) {
      return 'View Google Document';
    }
    if (hostname.includes('drive.google.com')) {
      return 'View Google Drive File';
    }
    
    // Default label based on hostname
    return `Open ${hostname}`;
  } catch (e) {
    // If URL parsing fails, return a generic label
    return 'Open Link';
  }
};
