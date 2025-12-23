import React from 'react';
import Logo from './Logo';


const Navbar = () => (
  <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 z-40">
    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-emerald-200">
        <Logo className="w-12 h-12" />
        </div>
        <span className="text-xl font-bold text-slate-800 tracking-tight">Smart<span className="text-blue-600">Clinic</span></span>
      </div>
      <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
        <a href="#services" className="hover:text-blue-600 transition">Services</a>
        <a href="#about" className="hover:text-blue-600 transition">Instructions</a>
      </div>
      <a href="#book" className="bg-blue-50 text-blue-700 px-5 py-2.5 rounded-full text-sm font-bold border border-blue-100 hover:bg-blue-100 transition">
        Emergency: 021-123-456
      </a>
    </div>
  </nav>
);

export default Navbar;