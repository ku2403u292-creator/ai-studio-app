import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ darkMode, toggleTheme }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'ABOUT', href: '#profile' },
    { label: 'WORK', href: '#archive' },
    { label: 'CONTACT', href: '#contact' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-[60] mix-blend-normal">
      {/* Desktop Header */}
      <div className="hidden md:flex justify-between items-center px-8 py-6 border-b border-ink dark:border-paper bg-paper/90 dark:bg-ink/90 backdrop-blur-sm transition-colors duration-300">
        
        {/* Left: Identity */}
        <div className="flex items-center gap-4">
           <div className="font-display text-4xl text-ink dark:text-paper leading-none select-none uppercase tracking-wide">
             ANNAHAT
           </div>
           <div className="font-mono text-xs border border-ink dark:border-paper px-1.5 py-0.5 rounded-full text-ink dark:text-paper">
             INDEX_24
           </div>
        </div>

        {/* Right: Navigation & Toggle */}
        <div className="flex items-center gap-8">
          {/* Inline Navigation */}
          <nav className="flex items-center gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.label}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="font-mono text-xs font-bold tracking-widest text-ink dark:text-paper hover:text-riso-pink dark:hover:text-riso-pink transition-colors relative group cursor-pointer"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-riso-pink transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Divider */}
          <div className="w-px h-4 bg-ink/20 dark:bg-paper/20" />

          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="flex items-center gap-3 group cursor-pointer"
            aria-label="Toggle Dark Mode"
          >
            <div className="font-mono text-xs font-bold text-ink dark:text-paper opacity-60 group-hover:opacity-100">
              {darkMode ? 'NEG' : 'POS'}
            </div>
            <div className={`
              w-6 h-6 rounded-full border border-ink dark:border-paper flex items-center justify-center overflow-hidden relative transition-all duration-300
              ${darkMode ? 'bg-paper' : 'bg-ink'}
            `}>
               <div className={`absolute w-full h-full bg-ink dark:bg-paper transition-transform duration-300 ${darkMode ? 'translate-y-full' : '-translate-y-full'}`}></div>
               <div className={`w-2 h-2 rounded-full ${darkMode ? 'bg-ink' : 'bg-paper'}`}></div>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden flex justify-between items-center px-4 py-4 border-b border-ink dark:border-paper bg-paper/95 dark:bg-ink/95 backdrop-blur-sm relative z-50">
         <div className="font-display text-3xl text-ink dark:text-paper uppercase tracking-wide">ANNAHAT</div>
         <div className="flex items-center gap-4">
            <button onClick={toggleTheme} className="font-mono text-xs border border-ink dark:border-paper px-2 py-1 text-ink dark:text-paper">
               {darkMode ? 'NEG' : 'POS'}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-ink dark:text-paper">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
         </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[73px] bg-paper dark:bg-ink z-40 flex flex-col p-8 gap-8 animate-[fadeIn_0.3s_ease-out]">
           {navLinks.map((link) => (
              <a 
                key={link.label}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="font-display text-6xl text-ink dark:text-paper hover:text-riso-pink transition-colors"
              >
                {link.label}
              </a>
            ))}
        </div>
      )}
    </header>
  );
};

export default Header;