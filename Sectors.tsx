import React from 'react';
import { Car, Scissors, Archive, Wind, LayoutDashboard } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Sectors: React.FC = () => {
  const { t } = useLanguage();

  const sectors = [
    { 
      name: t.sectors.items.auto.name, 
      icon: <Car className="w-12 h-12" />,
      desc: t.sectors.items.auto.desc,
      bgImage: "https://image2url.com/r2/default/files/1770495212658-09f90507-726b-47b8-80de-f4d85de1f5bd.png"
    },
    { 
      name: t.sectors.items.upholstery.name, 
      icon: <Scissors className="w-12 h-12" />,
      desc: t.sectors.items.upholstery.desc,
      bgImage: "https://media.istockphoto.com/id/919154632/photo/mattress-synthiphone-clasp-close-edge-for-your-design-gray.jpg?s=612x612&w=0&k=20&c=auUWYJ4SzQq_ECX4FsRWb1WxkIqnlW9mtQHQncqGTIg="
    },
    { 
      name: t.sectors.items.shoes.name, 
      icon: <Archive className="w-12 h-12" />,
      desc: t.sectors.items.shoes.desc,
      bgImage: "https://image2url.com/r2/default/files/1770494894996-3b3204f1-09ab-4f06-86b9-a2b9422406a8.webp"
    },
    { 
      name: t.sectors.items.filtration.name, 
      icon: <Wind className="w-12 h-12" />,
      desc: t.sectors.items.filtration.desc,
      bgImage: "https://media.istockphoto.com/id/178418763/photo/hvac.jpg?s=612x612&w=0&k=20&c=ca2tVhGSrlqT7JTsHoAqB11luZ_HFMxbzRKB-kZslW8="
    },
    { 
      name: t.sectors.items.layout.name, 
      icon: <LayoutDashboard className="w-12 h-12" />,
      desc: t.sectors.items.layout.desc,
      bgImage: "https://image2url.com/r2/default/files/1770503927879-0c62ce3e-3220-4307-b761-feb1233e5903.webp"
    }
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="sectors" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <span className="text-accent font-bold tracking-widest uppercase text-sm">{t.sectors.label}</span>
          <h2 className="text-4xl font-bold text-primary uppercase mt-2">{t.sectors.title}</h2>
          <p className="mt-4 text-gray-600 max-w-3xl">
            {t.sectors.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sectors.map((sector, index) => (
            <div 
              key={index} 
              className={`group relative border border-gray-100 p-6 transition-all duration-300 overflow-hidden flex flex-col justify-center ${!sector.bgImage ? 'bg-stone-50 hover:bg-primary min-h-[220px]' : 'min-h-[280px] items-center text-center'}`}
            >
              {/* Background Image Logic */}
              {sector.bgImage && (
                 <div className="absolute inset-0 z-0">
                    <img 
                      src={sector.bgImage} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      alt={sector.name} 
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-primary/80 transition-colors duration-300"></div>
                 </div>
              )}

              {/* Large Background Icon Effect - Only for non-image sectors */}
              {!sector.bgImage && (
                <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
                  {React.cloneElement(sector.icon as React.ReactElement<any>, { className: "w-24 h-24" })}
                </div>
              )}
              
              <div className="relative z-10 w-full">
                <div className={`mb-3 transition-colors ${sector.bgImage ? 'flex justify-center text-white' : 'text-accent group-hover:text-white'}`}>
                  {React.cloneElement(sector.icon as React.ReactElement<any>, { className: sector.bgImage ? "w-10 h-10 drop-shadow-md" : "w-10 h-10" })}
                </div>
                <h3 className={`font-bold uppercase mb-2 tracking-wide transition-colors ${!sector.bgImage ? 'text-3xl group-hover:text-white' : 'text-3xl font-bold text-white drop-shadow-md'}`}>
                  {sector.name}
                </h3>
                <p className={`transition-colors leading-tight ${!sector.bgImage ? 'text-base font-semibold text-gray-600 group-hover:text-gray-200' : 'text-sm font-medium text-white/90 drop-shadow-md'}`}>
                  {sector.desc}
                </p>
              </div>
            </div>
          ))}
          
          {/* Call to action card */}
          <div className="flex flex-col justify-center items-center bg-accent text-white p-6 text-center border border-accent min-h-[220px]">
            <h3 className="text-3xl font-bold uppercase mb-3">{t.sectors.items.cta.title}</h3>
            <p className="mb-4 text-base font-medium opacity-90 leading-tight">
              {t.sectors.items.cta.desc}
            </p>
            <a 
              href="#contact" 
              onClick={(e) => handleScroll(e, 'contact')}
              className="inline-block border border-white px-6 py-2 text-sm uppercase tracking-wider hover:bg-white hover:text-accent transition-colors cursor-pointer"
            >
              {t.sectors.items.cta.btn}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sectors;