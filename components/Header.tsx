import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6">
      <div className="container mx-auto text-center">
        <h1 className="unifrakturcook-bold text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-wider">
          Urban Lyrics Generator
        </h1>
        <p className="text-lg text-gray-400 mt-2">
          Craft your next hit with the power of Naga Codex
        </p>
      </div>
    </header>
  );
};

export default Header;