import React from 'react';
import { Layers, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Products: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="products" className="py-20 bg-stone-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary uppercase mb-4">{t.products.title}</h2>
          <div className="w-20 h-1 bg-accent mx-auto"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            {t.products.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* Product Category 1: Non Tissé Aiguilleté */}
          <div className="relative p-10 shadow-lg border-t-4 border-accent group hover:-translate-y-1 transition-transform duration-300 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <img 
                src="https://media.istockphoto.com/id/1160880197/photo/acoustic-board-materials-on-white-background.jpg?s=612x612&w=0&k=20&c=RCi7aPlkuE2BvRoc-mIXeZ36BJSW3YCjaPnoXO1hHnc=" 
                alt="Non Tissé Aiguilleté Texture" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            {/* Content */}
            <div className="relative z-10">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-white/80 backdrop-blur-sm rounded-full mr-4 shadow-sm">
                  <Layers className="text-accent w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-primary uppercase drop-shadow-md bg-white/40 px-3 py-1 rounded-sm backdrop-blur-[2px]">
                  {t.products.cat1.title}
                </h3>
              </div>
              <div className="bg-white/60 p-6 rounded-md backdrop-blur-sm shadow-sm">
                <p className="text-gray-900 font-bold mb-6 text-lg">
                  {t.products.cat1.desc}
                </p>
                <ul className="space-y-3">
                  {t.products.cat1.items.map((item, idx) => (
                    <li key={idx} className="flex items-center text-gray-900 font-bold">
                      <CheckCircle2 className="w-5 h-5 text-accent mr-3" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Product Category 2: Moquette Aiguilletée */}
          <div className="relative p-10 shadow-lg border-t-4 border-primary group hover:-translate-y-1 transition-transform duration-300 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <img 
                src="https://image2url.com/r2/default/files/1770505145867-3d6dc2b4-3a43-4dff-bede-0ab9f4e0632d.webp" 
                alt="Moquette Aiguilletée Texture" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            {/* Content */}
            <div className="relative z-10">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-white/80 backdrop-blur-sm rounded-full mr-4 shadow-sm">
                  <Layers className="text-primary w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-primary uppercase drop-shadow-md bg-white/40 px-3 py-1 rounded-sm backdrop-blur-[2px]">
                  {t.products.cat2.title}
                </h3>
              </div>
              <div className="bg-white/60 p-6 rounded-md backdrop-blur-sm shadow-sm">
                <p className="text-gray-900 font-bold mb-6 text-lg">
                  {t.products.cat2.desc}
                </p>
                <ul className="space-y-3">
                  {t.products.cat2.items.map((item, idx) => (
                    <li key={idx} className="flex items-center text-gray-900 font-bold">
                      <CheckCircle2 className="w-5 h-5 text-primary mr-3" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>

        {/* Capacity Highlight */}
        <div className="mt-16 text-white p-8 md:p-12 text-center rounded-sm shadow-xl relative overflow-hidden group">
           {/* Background Video */}
           <div className="absolute inset-0 z-0">
             <video 
               autoPlay 
               loop 
               muted 
               playsInline
               className="w-full h-full object-cover"
             >
               <source src="https://image2url.com/r2/default/files/1770504510623-b68ab919-3d44-445e-95d9-33e736532ff2.mp4" type="video/mp4" />
             </video>
             {/* Dark overlay for white text readability */}
             <div className="absolute inset-0 bg-stone-900/75"></div>
           </div>
           
          <div className="relative z-10">
            <h4 className="text-2xl md:text-3xl font-bold uppercase mb-2">{t.products.capacity.title}</h4>
            <p className="text-accent text-xl md:text-2xl font-display font-bold">{t.products.capacity.value}</p>
            <p className="mt-4 text-gray-200 max-w-2xl mx-auto text-sm md:text-base">
              {t.products.capacity.desc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;