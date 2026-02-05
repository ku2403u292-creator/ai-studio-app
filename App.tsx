import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Archive from './components/Archive';
import Footer from './components/Footer';
import Noise from './components/Noise';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check system preference on load
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`${darkMode ? 'dark' : ''} transition-colors duration-500`}>
      <div className="relative min-h-screen bg-paper dark:bg-ink transition-colors duration-500">
        <Noise />
        
        {/* Top Navigation */}
        <Header darkMode={darkMode} toggleTheme={toggleTheme} />
        
        {/* Main Content */}
        <main className="flex flex-col w-full pt-20 md:pt-24">
          <Hero />
          <About />
          <Archive />
          <Footer />
        </main>

        {/* Mobile floating button removed as it's replaced by Header mobile menu */}
      </div>
    </div>
  );
};

export default App;