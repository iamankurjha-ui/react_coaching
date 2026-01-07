import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-white text-xl font-bold">Logo</h1>
        <h1>Welcome to React </h1>
      </div>
    </nav>
  );
};

export default Navbar;