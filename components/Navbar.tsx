
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-brand-navy text-white py-4 px-6 sticky top-0 z-50 shadow-xl border-b border-brand-gold/30">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex flex-col items-center">
          <span className="font-cinzel text-2xl tracking-[0.2em] gold-text font-bold">VR</span>
          <span className="font-cinzel text-sm tracking-[0.5em] uppercase gold-text -mt-1">VRESIANA</span>
        </Link>
        <div className="hidden md:flex gap-8 items-center text-sm font-medium">
          <Link to="/" className="hover:gold-text transition-colors">الرئيسية</Link>
          <a href="#about" className="hover:gold-text transition-colors">عن الوكالة</a>
          <a href="#roadmap" className="hover:gold-text transition-colors">خارطة الطريق</a>
          <Link 
            to="/apply" 
            className="bg-brand-gold text-brand-navy px-6 py-2 rounded-sm font-bold hover:bg-white transition-all shadow-lg"
          >
            طلب وكالة
          </Link>
        </div>
        <Link to="/apply" className="md:hidden bg-brand-gold text-brand-navy px-4 py-2 text-xs rounded-sm font-bold">
          قدّم الآن
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
