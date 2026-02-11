import React from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Video with Overlay */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://image2url.com/r2/default/files/1770573642465-d98b0e9b-51f3-4524-9cb3-af1069b93561.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay for white text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Main Title - Adjusted size and line height for better fit on laptops */}
        <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-black uppercase mb-2 leading-[0.9] text-white drop-shadow-xl font-display tracking-tighter whitespace-pre-line">
          {t.hero.title}
        </h1>

        {/* Subtitle - Reduced margins to pull buttons up */}
        <div className="mt-6 mb-10">
          <p className="max-w-5xl mx-auto text-lg md:text-2xl lg:text-3xl text-white font-display font-medium leading-tight uppercase tracking-wide drop-shadow-md">
            {t.hero.subtitle}
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <a 
            href="#products" 
            onClick={(e) => handleScroll(e, 'products')}
            className="bg-white hover:bg-gray-100 text-black px-10 py-4 md:px-12 md:py-5 uppercase tracking-widest font-bold text-sm md:text-base transition-all shadow-xl cursor-pointer hover:scale-105"
          >
            {t.hero.productsBtn}
          </a>
          <a 
            href="#contact" 
            onClick={(e) => handleScroll(e, 'contact')}
            className="border-2 border-white text-white hover:bg-white hover:text-black px-10 py-4 md:px-12 md:py-5 uppercase tracking-widest font-bold text-sm md:text-base transition-all shadow-xl cursor-pointer hover:scale-105"
          >
            {t.hero.contactBtn}
          </a>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce z-10 hidden md:block">
        <a 
          href="#history" 
          onClick={(e) => handleScroll(e, 'history')}
          className="text-white opacity-80 hover:opacity-100 transition-opacity drop-shadow-md cursor-pointer"
        >
          <ChevronDown size={40} />
        </a>
      </div>
    </section>
  );
};

export default Hero;