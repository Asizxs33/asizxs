import { useState, useMemo, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedDishes from './components/FeaturedDishes';
import MenuGrid from './components/MenuGrid';
import Contacts from './components/Contacts';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';
import { categories, menuItems } from './data/menuData';
import { Language } from './types/menu';

function App() {
  const [language, setLanguage] = useState<Language>('kz');
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const menuRef = useRef<HTMLElement>(null);

  const filteredItems = useMemo(() => {
    return menuItems.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  const scrollToMenu = () => {
    menuRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header language={language} setLanguage={setLanguage} />
      <Hero onMenuClick={scrollToMenu} />
      <FeaturedDishes 
        language={language} 
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        onItemClick={scrollToMenu}
      />
      <main ref={menuRef} className="bg-gradient-to-b from-amber-50/30 via-white to-amber-50/20">
        <MenuGrid items={filteredItems} language={language} />
      </main>
      <Contacts />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
