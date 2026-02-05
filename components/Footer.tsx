import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-ink dark:bg-paper text-paper dark:text-ink py-20 px-4 md:px-20 relative overflow-hidden transition-colors duration-300 scroll-mt-28 md:scroll-mt-32">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
         <div>
            <h2 className="font-display text-6xl md:text-8xl mb-8 leading-none">
              LET'S MAKE<br/>NOISE.
            </h2>
            <div className="flex flex-col gap-4 font-mono text-sm md:text-base">
               <a href="mailto:annahatbains@gmail.com" className="hover:text-riso-pink transition-colors">ANNAHATBAINS@GMAIL.COM</a>
               <a href="https://www.instagram.com/aannahat" target="_blank" rel="noopener noreferrer" className="hover:text-riso-pink transition-colors">INSTAGRAM_ @AANNAHAT</a>
               <a href="https://www.linkedin.com/in/annahat-bains" target="_blank" rel="noopener noreferrer" className="hover:text-riso-pink transition-colors">LINKEDIN_ /IN/ANNAHAT-BAINS</a>
            </div>
         </div>

         <div className="flex flex-col justify-end items-start md:items-end">
            <p className="font-serif text-2xl md:text-3xl max-w-sm text-left md:text-right leading-snug mb-8">
              "Design is the method of putting form and content together. Design, just as art, has multiple definitions; there is no single definition. Design can be art. Design can be aesthetics. Design is so simple, that's why it is so complicated." — Paul Rand
            </p>
            <div className="font-mono text-xs text-paper/50 dark:text-ink/50">
               © 2024 ANNAHAT BAINS. ALL RIGHTS RESERVED.
            </div>
         </div>
      </div>

      {/* Big Decorative Hindi Text Footer */}
      <div className="absolute -bottom-[5%] left-0 w-full text-center pointer-events-none opacity-10">
         <span className="font-display text-[20vw] leading-none text-paper/20 dark:text-ink/20">अन्नाहत</span>
      </div>

    </footer>
  );
};

export default Footer;