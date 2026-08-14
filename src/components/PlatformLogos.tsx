import React from 'react';

interface LogoProps {
  className?: string;
  colored?: boolean;
}

// Google Scholar Logo
export const GoogleScholarLogo: React.FC<LogoProps> = ({ className = "w-4 h-4", colored = true }) => {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {colored ? (
        <>
          <path d="M12 2L1 8.5L12 15L21 9.7V16.5H23V8.5L12 2Z" fill="#4285F4" />
          <path d="M5 12.8V17.2C5 19.3 8.1 21 12 21C15.9 21 19 19.3 19 17.2V12.8L12 16.5L5 12.8Z" fill="#34A853" />
          <path d="M12 15L1 8.5L12 2L21 8.5L12 15Z" fill="#4285F4" />
          <path d="M12 15L21 8.5L23 9.7L12 16.5L5 12.8L12 15Z" fill="#FBBC05" />
        </>
      ) : (
        <path
          d="M12 2L1 8.5L12 15L21 9.7V16.5H23V8.5L12 2ZM5 12.8V17.2C5 19.3 8.1 21 12 21C15.9 21 19 19.3 19 17.2V12.8L12 16.5L5 12.8Z"
          fill="currentColor"
        />
      )}
    </svg>
  );
};

// ResearchGate Logo
export const ResearchGateLogo: React.FC<LogoProps> = ({ className = "w-4 h-4", colored = true }) => {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="5" fill={colored ? "#00CCBB" : "currentColor"} />
      <path
        d="M6.8 17.5V6.5H11.5C14.1 6.5 15.8 8 15.8 10.3C15.8 11.9 14.9 13.1 13.5 13.7L16.2 17.5H13.2L10.9 14H9.5V17.5H6.8ZM9.5 11.7H11.2C12.4 11.7 13.1 11.1 13.1 10.1C13.1 9.1 12.4 8.6 11.2 8.6H9.5V11.7Z"
        fill={colored ? "#FFFFFF" : "#081411"}
      />
    </svg>
  );
};

// Wikipedia Logo
export const WikipediaLogo: React.FC<LogoProps> = ({ className = "w-4 h-4", colored = true }) => {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="11" fill={colored ? "#FFFFFF" : "currentColor"} opacity={colored ? "0.95" : "1"} />
      <path
        d="M12.09 13.12L9.87 7.66L7.61 13.12H12.09ZM23 19H19.38L16.97 13.26H10.95L8.63 19H5L.08 6H3.27L6.79 15.07L9.89 7.54L8.52 6H11.81L14.99 13.58L18.53 4.51H21.69L16.99 16.02L19.37 21.69H22V19H23Z"
        fill={colored ? "#000000" : "#081411"}
        transform="scale(0.7) translate(5, 5)"
      />
    </svg>
  );
};

// PubMed Central (PMC) Logo
export const PmcLogo: React.FC<LogoProps> = ({ className = "w-4 h-4", colored = true }) => {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="5" fill={colored ? "#20558a" : "currentColor"} />
      <path
        d="M4.5 7H8C9.4 7 10.5 8.1 10.5 9.5C10.5 10.9 9.4 12 8 12H6.2V17H4.5V7ZM6.2 8.5V10.5H7.8C8.5 10.5 9 10 9 9.5C9 9 8.5 8.5 7.8 8.5H6.2Z"
        fill="#FFFFFF"
      />
      <path
        d="M11.5 7H13.2L15 12.8L16.8 7H18.5V17H17V9.5L15.4 14.8H14.6L13 9.5V17H11.5V7Z"
        fill="#3399FF"
      />
    </svg>
  );
};
