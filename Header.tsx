import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: t.nav.home, href: '#home' },
    { name: t.nav.history, href: '#history' },
    { name: t.nav.expertise, href: '#history' },
    { name: t.nav.products, href: '#products' },
    { name: t.nav.sectors, href: '#sectors' },
    { name: t.nav.contact, href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a 
          href="#home" 
          className="flex items-center gap-4 group"
          onClick={(e) => handleNavClick(e, '#home')}
        >
          <img 
            src="https://image2url.com/r2/default/files/1770500743294-f9621e10-0326-4a2f-b820-c6ed9cf44a77.png" 
            alt="SARL NONTISSAL Logo" 
            className="h-16 md:h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          {/* Logo Text stylized as a secondary logo */}
          <div className="flex flex-col justify-center border-l-2 border-accent/60 pl-4 h-14">
            <span className={`text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase leading-none mb-1 ${
              isScrolled || isMobileMenuOpen ? 'text-gray-500' : 'text-gray-300'
            }`}>
              SARL
            </span>
            <span className={`text-2xl md:text-4xl font-display font-black tracking-wider uppercase leading-none transition-colors duration-300 ${
              isScrolled || isMobileMenuOpen ? 'text-primary' : 'text-white drop-shadow-md'
            }`}>
              Nontissal
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex space-x-6 lg:space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm font-medium tracking-wide uppercase hover:text-accent transition-colors relative group ${
                  isScrolled ? 'text-primary' : 'text-white/90 drop-shadow-md'
                }`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>
          
          {/* Language Toggle Desktop */}
          <div className={`flex items-center gap-2 border-l pl-4 ${isScrolled ? 'border-gray-300' : 'border-white/30'}`}>
            <button 
              onClick={() => setLanguage('fr')}
              className={`text-xs font-bold px-2 py-1 rounded transition-colors ${
                language === 'fr' 
                  ? 'bg-accent text-white' 
                  : isScrolled ? 'text-gray-500 hover:text-accent' : 'text-white/80 hover:text-white'
              }`}
            >
              FR
            </button>
            <button 
              onClick={() => setLanguage('en')}
              className={`text-xs font-bold px-2 py-1 rounded transition-colors ${
                language === 'en' 
                  ? 'bg-accent text-white' 
                  : isScrolled ? 'text-gray-500 hover:text-accent' : 'text-white/80 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-4 md:hidden">
            {/* Mobile Language Toggle */}
            <div className="flex items-center gap-1">
                <button 
                onClick={() => setLanguage('fr')}
                className={`text-xs font-bold px-2 py-1 rounded transition-colors ${
                    language === 'fr' 
                    ? 'bg-accent text-white' 
                    : isScrolled ? 'text-gray-500' : 'text-white'
                }`}
                >
                FR
                </button>
                <button 
                onClick={() => setLanguage('en')}
                className={`text-xs font-bold px-2 py-1 rounded transition-colors ${
                    language === 'en' 
                    ? 'bg-accent text-white' 
                    : isScrolled ? 'text-gray-500' : 'text-white'
                }`}
                >
                EN
                </button>
            </div>

            <button 
            className="focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
            {isMobileMenuOpen ? (
                <X className={`w-8 h-8 ${isScrolled ? 'text-primary' : 'text-primary'}`} />
            ) : (
                <Menu className={`w-8 h-8 ${isScrolled ? 'text-primary' : 'text-white'}`} />
            )}
            </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100">
          <div className="flex flex-col px-6 py-6 space-y-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-primary font-bold text-xl uppercase tracking-wider border-b border-gray-100 pb-2 hover:text-accent transition-colors"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;