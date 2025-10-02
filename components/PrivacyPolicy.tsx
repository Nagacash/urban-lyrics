import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';
import Button from './ui/Button';

interface PrivacyPolicyProps {
  isOpen: boolean;
  onClose: () => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ isOpen, onClose }) => {
  React.useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-policy-title"
    >
      <style>{`.animate-fade-in { animation: fadeIn 0.3s ease-out; } @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`}</style>
      <Card
        className="w-full max-w-2xl h-auto max-h-[80vh] flex flex-col bg-gray-900 border-gray-700"
        onClick={(e) => e.stopPropagation()}
      >
        <CardHeader className="flex-shrink-0">
          <div className="flex justify-between items-center">
            <CardTitle id="privacy-policy-title">Privacy Policy</CardTitle>
            <Button
              onClick={onClose}
              className="h-8 w-8 p-0 text-2xl bg-gray-700 hover:bg-gray-600"
              aria-label="Close privacy policy"
            >
              &times;
            </Button>
          </div>
          <CardDescription>Last updated: July 26, 2024</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow overflow-y-auto space-y-4 pr-3">
            <h4 className="font-bold text-lg text-cyan-400">Introduction</h4>
            <p>This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.</p>

            <h4 className="font-bold text-lg text-cyan-400">Information We Collect</h4>
            <p>We do not collect or store any personally identifiable information from our users. All data entered into the lyric generator, such as topics or style preferences, is transmitted directly to the Google Gemini API for processing and is not saved on our servers.</p>

            <h4 className="font-bold text-lg text-cyan-400">Cookies</h4>
            <p>We use local storage solely for the purpose of managing your cookie consent preferences. A single item is stored in your browser's local storage to remember whether you have accepted or declined our cookie policy. This prevents the cookie banner from appearing on subsequent visits. We do not use cookies for tracking or analytics.</p>

            <h4 className="font-bold text-lg text-cyan-400">Google Gemini API</h4>
            <p>This service uses the Google Gemini API to generate lyrics. Your prompts are sent to Google's servers to be processed. We recommend reviewing <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-cyan-400">Google's Privacy Policy</a> to understand how they handle data. We do not have control over the data once it is sent to the API.</p>

            <h4 className="font-bold text-lg text-cyan-400">Changes to this Privacy Policy</h4>
            <p>We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page.</p>

            <h4 className="font-bold text-lg text-cyan-400">Contact Us</h4>
            <p>If you have any questions about this Privacy Policy, please contact us through the appropriate channels.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default PrivacyPolicy;