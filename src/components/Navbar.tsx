import React, { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';
import { X, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);
  const navbarClasses = `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[#1c1814] bg-opacity-95 shadow-xl py-3' : 'bg-transparent py-6'}`;
  const navLinks = [{
    name: 'Home',
    path: '/'
  }, {
    name: 'About',
    path: '/about'
  }, {
    name: 'Menu',
    path: '/menu'
  }, {
    name: 'Gallery',
    path: '/gallery'
  }, {
    name: 'Contact',
    path: '/contact'
  }];
  return <nav className={navbarClasses}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <RouterLink to="/" className="text-2xl font-bold font-cormorant tracking-wider">
          <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          duration: 0.5
        }} className={`text-3xl ${scrolled ? 'text-[#e3d3ba]' : 'text-white'}`}>
            KROG
          </motion.div>
        </RouterLink>
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-10">
          {navLinks.map(link => <RouterLink key={link.name} to={link.path} className={`${scrolled ? 'text-[#e3d3ba]' : 'text-white'} hover:text-[#c87145] font-medium transition-colors`}>
                {link.name}
              </RouterLink>)}
        </div>
        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className={`${scrolled ? 'text-[#e3d3ba]' : 'text-white'} hover:text-[#c87145] transition-colors`}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && <motion.div initial={{
        opacity: 0,
        height: 0
      }} animate={{
        opacity: 1,
        height: 'auto'
      }} exit={{
        opacity: 0,
        height: 0
      }} transition={{
        duration: 0.3
      }} className="md:hidden bg-[#1c1814] shadow-md overflow-hidden">
            <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
              {navLinks.map(link => <RouterLink key={link.name} to={link.path} className="text-[#e3d3ba] hover:text-[#c87145] font-medium transition-colors py-2" onClick={() => setIsOpen(false)}>
                    {link.name}
                  </RouterLink>)}
            </div>
          </motion.div>}
      </AnimatePresence>
    </nav>;
};