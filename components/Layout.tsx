import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import Button from './Button';
import Scene from './3d/Scene';
import CustomCursor from './CustomCursor';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'Our Story', path: '/our-story' },
    { name: 'Enquiry', path: '/enquiry' },
  ];

  return (
    <div className="flex flex-col min-h-screen font-sans bg-dark text-gray-100 relative">
      <CustomCursor />
      
      {/* 3D Background - Persistent across pages */}
      <Scene />

      {/* Navbar */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
          scrolled 
            ? 'bg-dark/80 backdrop-blur-md border-white/5 py-4' 
            : 'bg-transparent border-transparent py-8'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group relative z-50 clickable" onClick={closeMenu}>
            <div className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center">
               <div className="absolute inset-0 bg-primary/20 rounded-lg transform rotate-45 group-hover:rotate-90 transition-transform duration-500"></div>
               <div className="absolute inset-0 border border-primary/50 rounded-lg transform -rotate-12 group-hover:rotate-0 transition-transform duration-500"></div>
               <span className="font-bold text-primary text-xl relative z-10">A</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-black font-heading tracking-tighter text-white leading-none group-hover:text-primary transition-colors duration-300">
                APEX
              </span>
              <span className="text-[10px] md:text-xs font-bold text-gray-400 tracking-[0.3em] uppercase leading-none">
                Civil & Construction
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-5 py-2 text-sm font-semibold tracking-wide transition-all duration-300 rounded-full hover:text-white group overflow-hidden clickable ${
                  location.pathname === link.path ? 'text-white' : 'text-gray-400'
                }`}
              >
                <span className="relative z-10">{link.name}</span>
                 {location.pathname === link.path && (
                   <span className="absolute bottom-0 left-0 w-full h-px bg-primary shadow-[0_0_10px_rgba(245,158,11,0.8)]"></span>
                 )}
              </Link>
            ))}
            <div className="ml-6 pl-6 border-l border-white/10">
              <Button to="/enquiry" variant="outline" className="py-2 px-6 text-xs clickable">
                Get Quote
              </Button>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden relative z-50 p-2 text-gray-100 hover:text-primary transition-colors focus:outline-none clickable"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
             {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        <div
          className={`fixed inset-0 bg-black/95 backdrop-blur-xl z-40 flex items-center justify-center transition-all duration-500 ease-in-out md:hidden ${
            isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
          }`}
        >
          <nav className="flex flex-col items-center space-y-8 relative z-10 w-full px-6">
            {navLinks.map((link, idx) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={`text-4xl font-heading font-black uppercase tracking-tighter transition-all duration-300 transform hover:scale-105 hover:text-primary ${
                  location.pathname === link.path ? 'text-white' : 'text-gray-500'
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content - Relative to sit on top of fixed canvas */}
      <main className="flex-grow relative z-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="glass border-t border-white/5 pt-20 pb-10 relative z-10 mt-auto">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
               <h3 className="text-2xl font-black font-heading text-white">APEX<span className="text-primary">.</span></h3>
               <p className="text-gray-500 text-sm leading-relaxed">
                  Breaking boundaries in civil engineering. We build the impossible.
               </p>
               <div className="flex gap-4">
                 {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                   <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-black hover:border-primary transition-all duration-300 clickable">
                     <Icon size={16} />
                   </a>
                 ))}
               </div>
            </div>
            
            {/* Quick columns */}
            <div>
              <h4 className="text-white font-bold mb-6">Company</h4>
              <ul className="space-y-3 text-sm text-gray-500">
                 <li className="hover:text-primary transition-colors cursor-pointer clickable"><Link to="/">Home</Link></li>
                 <li className="hover:text-primary transition-colors cursor-pointer clickable"><Link to="/about">About Us</Link></li>
                 <li className="hover:text-primary transition-colors cursor-pointer clickable"><Link to="/careers">Careers</Link></li>
                 <li className="hover:text-primary transition-colors cursor-pointer clickable"><Link to="/news">News</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Services</h4>
              <ul className="space-y-3 text-sm text-gray-500">
                 <li className="hover:text-primary transition-colors cursor-pointer clickable"><Link to="/projects">Design Build</Link></li>
                 <li className="hover:text-primary transition-colors cursor-pointer clickable"><Link to="/projects">Construction</Link></li>
                 <li className="hover:text-primary transition-colors cursor-pointer clickable"><Link to="/projects">Renovation</Link></li>
                 <li className="hover:text-primary transition-colors cursor-pointer clickable"><Link to="/projects">Management</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Legal</h4>
              <ul className="space-y-3 text-sm text-gray-500">
                 <li className="hover:text-primary transition-colors cursor-pointer clickable">Privacy Policy</li>
                 <li className="hover:text-primary transition-colors cursor-pointer clickable">Terms of Service</li>
                 <li className="hover:text-primary transition-colors cursor-pointer clickable">Cookie Policy</li>
                 <li className="hover:text-primary transition-colors cursor-pointer clickable">Sitemap</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-600 text-xs pt-8 border-t border-white/5">
             <p>&copy; 2024 Apex Civil. All Rights Reserved.</p>
             <p>Designed with Vision.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;