import React, { useEffect, useState } from 'react';
import { Link } from 'react-scroll';
import { IoCloseSharp } from 'react-icons/io5';
import { FaBars } from 'react-icons/fa';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const menuLinks = [
    { name: 'Home', to: 'home' },
    { name: 'About', to: 'about' },
    { name: 'Services', to: 'services' },
    { name: 'Packages', to: 'packages' },
    { name: 'Contact', to: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // FIX: Changed screenY to scrollY
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-50 py-4 lg:px-[100px] px-7 transition-all duration-300 
        ${scrolled || menuOpen ? 'bg-black/90 backdrop-blur-sm shadow-xl' : 'bg-black/20'}`}
      >
        <div className='flex justify-between items-center max-w-7xl mx-auto'>
          
          {/* Logo */}
          <div className='text-orange-600 font-bold lg:text-4xl text-2xl cursor-pointer tracking-tighter'>
            GLOBESPRINT<span className='text-white'>.</span>
          </div>

          {/* Desktop Menu */}
          <nav className='hidden md:block'>
            <ul className='flex space-x-8 text-sm uppercase tracking-widest text-white font-medium'>
              {menuLinks.map((link) => (
                <li key={link.to}>
                  <Link 
                    to={link.to} 
                    spy={true} 
                    smooth={true} 
                    duration={500} 
                    offset={-70}
                    activeClass="text-orange-600"
                    className='cursor-pointer hover:text-orange-500 transition-colors'
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className='text-white text-2xl md:hidden' 
            onClick={() => setMenuOpen(true)}
          >
            <FaBars />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-black z-[60] transform transition-transform duration-500 
        ${menuOpen ? 'translate-y-0' : '-translate-y-full'} flex flex-col items-center justify-center`}
      >
        <IoCloseSharp 
          className='absolute top-6 right-8 text-4xl text-white cursor-pointer' 
          onClick={() => setMenuOpen(false)}
        />
        <ul className='space-y-10 text-center'>
          {menuLinks.map((link) => (
            <li key={link.to}>
              <Link 
                to={link.to} 
                smooth={true} 
                duration={500} 
                className='text-3xl text-white hover:text-orange-600 transition'
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Header;