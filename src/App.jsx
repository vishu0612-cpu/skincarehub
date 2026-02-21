import { useState } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SkinTypeSelector from './components/SkinTypeSelector';
import SkinDetailPage from './components/SkinDetailPage';
import Footer from './components/Footer';
import { skinTypes } from './data/skincareData';

function App() {
  const [activeType, setActiveType] = useState('oily');
  const activeSkin = skinTypes.find(s => s.id === activeType);

  return (
    <>
      <Navbar activeType={activeType} setActiveType={setActiveType} />
      <Hero setActiveType={setActiveType} />
      <SkinTypeSelector activeType={activeType} setActiveType={setActiveType} />
      {activeSkin && <SkinDetailPage key={activeType} data={activeSkin} />}
      <Footer />
    </>
  );
}

export default App;
