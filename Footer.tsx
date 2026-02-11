import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-stone-950 text-white py-12 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <h2 className="text-xl font-bold tracking-wider uppercase mb-1">SARL NONTISSAL</h2>
          <p className="text-xs text-gray-500 uppercase tracking-widest">Ex. Lux Action</p>
        </div>
        
        <div className="text-sm text-gray-500 text-center md:text-right">
          <p>&copy; {new Date().getFullYear()} SARL NONTISSAL. {t.footer.rights}</p>
          <p className="mt-1 text-xs">{t.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;