import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-purple">
        Product Image Studio
      </h1>
      <p className="mt-2 text-lg text-gray-400">
        Transform your product photos with AI
      </p>
    </header>
  );
};

export default Header;
