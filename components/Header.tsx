
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
        AI Figurine Generator
      </h1>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-400">
        Upload a character image and watch it transform into a stunning, realistic 1/7 scale collectible figurine in a detailed desk environment.
      </p>
    </header>
  );
};

export default Header;
