import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Catalog from './components/Catalog';
import Features from './components/Features';
import Faq from './components/Faq';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState('');

  const handleOrderClick = (materialName: string) => {
    setSelectedMaterial(materialName);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-orange-200 selection:text-orange-900">
      <Header />
      <main>
        <Hero onOrderClick={() => handleOrderClick('Обратная связь')} />
        <About onOrderClick={() => handleOrderClick('Коммерческое предложение')} />
        <Catalog onOrderClick={handleOrderClick} />
        <Features />
        <Faq />
      </main>
      <Footer />
      
      <OrderModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        selectedMaterial={selectedMaterial} 
      />
    </div>
  );
}

export default App;