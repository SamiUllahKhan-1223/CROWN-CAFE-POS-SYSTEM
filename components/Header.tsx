
import React from 'react';

const CrownIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-10 w-10 text-amber-500"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path d="M10 2a.75.75 0 01.682.433l2.25 4.5a.75.75 0 01-.65 1.055H7.718a.75.75 0 01-.65-1.055l2.25-4.5A.75.75 0 0110 2zM3 12a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm1 3a1 1 0 100 2h10a1 1 0 100-2H4z" />
  </svg>
);

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-center space-x-4">
        <CrownIcon />
        <h1 className="text-4xl font-bold text-amber-900 tracking-wider">
          Crown Cafe
        </h1>
      </div>
    </header>
  );
};

export default Header;
