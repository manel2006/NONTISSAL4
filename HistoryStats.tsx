import React from 'react';
import { Factory, TrendingUp, Users, Calendar } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const HistoryStats: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="history" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top Section: Presentation & History */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20 items-center">
          <div>
            <div className="inline-block border-l-4 border-accent pl-4 mb-6">
              <h2 className="text-3xl md:text-4xl font-bold text-primary uppercase whitespace-pre-line">{t.history.title}</h2>
            </div>
            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p>
                <strong className="text-primary font-semibold">{t.history.p1}</strong>
                {t.history.p1_rest}
              </p>
              <p>
                {t.history.p2}
              </p>
              <p>
                {t.history.p3} <strong className="text-primary">{t.history.p3_bold}</strong> {t.history.p3_rest}
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-stone-50 p-8 border-b-4 border-accent shadow-sm hover:shadow-md transition-shadow">
              <Calendar className="text-accent mb-4 w-10 h-10" />
              <h3 className="text-4xl font-bold text-primary mb-2">2002</h3>
              <p className="text-gray-500 uppercase text-sm tracking-wide">{t.history.stats.creation}</p>
            </div>
            <div className="bg-stone-50 p-8 border-b-4 border-primary shadow-sm hover:shadow-md transition-shadow">
              <Factory className="text-primary mb-4 w-10 h-10" />
              <h3 className="text-4xl font-bold text-primary mb-2">5000<span className="text-lg align-top">m²</span></h3>
              <p className="text-gray-500 uppercase text-sm tracking-wide">{t.history.stats.area}</p>
            </div>
            <div className="bg-stone-50 p-8 border-b-4 border-primary shadow-sm hover:shadow-md transition-shadow">
              <TrendingUp className="text-primary mb-4 w-10 h-10" />
              <h3 className="text-4xl font-bold text-primary mb-2">3.5<span className="text-lg align-top">M</span></h3>
              <p className="text-gray-500 uppercase text-sm tracking-wide">{t.history.stats.capacity}</p>
            </div>
            <div className="bg-stone-50 p-8 border-b-4 border-accent shadow-sm hover:shadow-md transition-shadow">
              <Users className="text-accent mb-4 w-10 h-10" />
              <h3 className="text-4xl font-bold text-primary mb-2">100<span className="text-lg align-top">MDA</span></h3>
              <p className="text-gray-500 uppercase text-sm tracking-wide">{t.history.stats.capital}</p>
            </div>
          </div>
        </div>

        {/* Bottom Section: Infrastructure Image Banner */}
        <div className="relative h-80 md:h-[500px] w-full overflow-hidden rounded-sm shadow-xl group">
           {/* Static Background Image */}
           <img 
             src="https://image2url.com/r2/default/files/1770574208836-7d281b7a-71bf-40a7-ad52-c5c2bd16bae2.jpg" 
             alt="Infrastructures" 
             className="absolute inset-0 w-full h-full object-cover transition-transform duration-[20s] hover:scale-105"
           />
          
          {/* Overlay Content */}
          <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-6 z-10">
             <div className="max-w-4xl bg-black/20 backdrop-blur-sm p-8 rounded-lg border border-white/10 shadow-2xl">
               <h3 className="text-white text-3xl md:text-4xl font-bold uppercase mb-6 drop-shadow-xl tracking-wide">
                 {t.history.infraTitle}
               </h3>
               <p className="text-white text-lg md:text-xl font-medium leading-relaxed drop-shadow-lg">
                 {t.history.infraDesc}
               </p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HistoryStats;