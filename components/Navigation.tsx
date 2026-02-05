import React from 'react';
import { NAV_ITEMS } from '../constants';

const Navigation: React.FC = () => {
  return (
    <nav className="fixed left-0 top-0 h-full w-12 md:w-16 border-r border-ink bg-paper z-40 hidden md:flex flex-col justify-between py-8 items-center">
      <div className="writing-vertical-lr transform rotate-180 font-mono text-xs tracking-widest text-ink/60">
        VISUAL COMMUNICATION ARCHIVE
      </div>
      
      <div className="flex flex-col gap-12">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.index}
            href={item.href}
            className="group relative flex items-center justify-center w-full"
          >
            <span className="absolute left-full ml-4 font-mono text-xs bg-ink text-paper px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              {item.label}
            </span>
            <div className="w-2 h-2 border border-ink bg-transparent group-hover:bg-riso-pink transition-colors rotate-45" />
          </a>
        ))}
      </div>

      <div className="font-mono text-xs font-bold">
        AB©24
      </div>
      
      <style>{`
        .writing-vertical-lr {
          writing-mode: vertical-lr;
        }
      `}</style>
    </nav>
  );
};

export default Navigation;