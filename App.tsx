import React from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header';
import Hero from './components/Hero';
import HistoryStats from './components/HistoryStats';
import Products from './components/Products';
import Sectors from './components/Sectors';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-stone-50 font-sans text-stone-900">
        <Header />
        <main>
          <Hero />
          <HistoryStats />
          <Products />
          <Sectors />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default App;