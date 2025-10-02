import React from 'react';
import Button from './ui/Button';

const CookieBanner: React.FC = () => {
  const [showBanner, setShowBanner] = React.useState(false);

  React.useEffect(() => {
    const consent = localStorage.getItem('cookie_consent');
    if (consent !== 'true') {
      setShowBanner(true);
    }
  }, []);

  const handleConsent = () => {
    localStorage.setItem('cookie_consent', 'true');
    setShowBanner(false);
  };

  if (!showBanner) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 p-4 z-50 animate-slide-up">
      <style>{`.animate-slide-up { animation: slideUp 0.5s ease-out; } @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }`}</style>
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-300 text-center sm:text-left">
          We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
        </p>
        <div className="flex-shrink-0 flex gap-2">
          <Button onClick={handleConsent} className="h-9 px-4 text-sm">
            Accept
          </Button>
           <Button onClick={handleConsent} className="h-9 px-4 text-sm bg-gray-700 hover:bg-gray-600">
            Decline
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;