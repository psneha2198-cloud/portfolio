import React from 'react';

const Navbar = () => (
  <nav className="bg-white shadow-md py-4 px-8 fixed w-full z-50">
    <div className="flex justify-between items-center">
      <div className="font-bold text-xl">Sneha Patel</div>
      <div className="space-x-6">
        <a href="#about" className="hover:text-blue-500">About</a>
        <a href="#skills" className="hover:text-blue-500">Skills</a>
        <a href="#projects" className="hover:text-blue-500">Projects</a>
        <a href="#education" className="hover:text-blue-500">Education</a>
        <a href="#contact" className="hover:text-blue-500">Contact</a>
      </div>
    </div>
  </nav>
);

export default Navbar;
