import React from 'react';
import PrivacyPolicy from './PrivacyPolicy';

const Footer: React.FC = () => {
  const [isPolicyVisible, setIsPolicyVisible] = React.useState(false);

  const handlePolicyClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsPolicyVisible(true);
  };

  return (
    <>
      <footer className="py-6 mt-8 border-t border-gray-800">
        <div className="container mx-auto text-center text-sm text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>Powered by Naga Codex</p>
          <div className="flex items-center gap-2">
            <span>Design by <a href="https://www.linkedin.com/in/maurice-holda/" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-300">Maurice Holda</a></span>
            <span>|</span>
            <button 
              onClick={handlePolicyClick} 
              className="underline hover:text-gray-300 bg-transparent border-none p-0 cursor-pointer text-sm"
              aria-label="Open Privacy Policy"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </footer>
      <PrivacyPolicy isOpen={isPolicyVisible} onClose={() => setIsPolicyVisible(false)} />
    </>
  );
};

export default Footer;