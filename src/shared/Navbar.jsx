import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <nav className="max-w-8/12 mx-auto px-4 py-3 flex items-center justify-between">
      {/* Logo */}
      <div className="text-xl font-bold">MyLogo</div>

      {/* Desktop Menu */}
      <div className="hidden md:flex space-x-6 flex-1 justify-end items-center">
        <Link to="/" className="hover:text-[#007E85] ">Home</Link>
        <Link to='service' className="hover:text-[#007E85]">Service</Link>
        <Link to='Contact-us'  className="hover:text-[#007E85]">Contact Us</Link>
        <Link to='SingUp'  className="text-[#007E85]">Sing Up</Link>
        <Link to='Login' className="bg-[#007E85] px-6 py-2 rounded-sm font-bold text-amber-50  ">Login</Link>
        
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-blue-600 flex flex-col md:hidden">
          <a href="#" className="px-4 py-2 hover:bg-blue-500">Home</a>
          <a href="#" className="px-4 py-2 hover:bg-blue-500">About</a>
          <a href="#" className="px-4 py-2 hover:bg-blue-500">Services</a>
          <a href="#" className="px-4 py-2 hover:bg-blue-500">Contact</a>
        </div>
      )}
    </nav>
    );
};

export default Navbar;