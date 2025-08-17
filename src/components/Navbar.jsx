import React from "react";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0f]/70 backdrop-blur-md border-b border-white/10">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
       
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-pink-400">
          AI Tool
        </h1>

        
        <ul className="hidden sm:flex space-x-8 text-gray-300 font-medium">
          <li>
            <a href="#hero" className="hover:text-white transition">
              Home
            </a>
          </li>
          <li>
            <a href="#features" className="hover:text-white transition">
              Features
            </a>
          </li>
          <li>
            <a href="#pricing" className="hover:text-white transition">
              Pricing
            </a>
          </li>
          <li>
            <a href="#testimonials" className="hover:text-white transition">
              Testimonials
            </a>
          </li>
          <li>
            <a href="#footer" className="hover:text-white transition">
              Contact
            </a>
          </li>
        </ul>

       
        <a
          href="#pricing"
          className="hidden sm:inline-block px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-medium hover:opacity-90 transition"
        >
          Get Started
        </a>
      </nav>
    </header>
  );
};

export default Navbar;
