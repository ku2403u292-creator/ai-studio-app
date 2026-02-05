import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="manifesto" className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden border-b-2 border-ink dark:border-paper transition-colors duration-300">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[10%] left-[5%] text-[20vw] md:text-[25vw] leading-none text-riso-blue/10 dark:text-riso-blue/20 font-bold blur-[2px] select-none transition-colors">
          अन्नाहत
        </div>
        <div className="absolute bottom-[5%] right-[0%] text-[20vw] md:text-[25vw] leading-none text-riso-pink/10 dark:text-riso-pink/20 font-bold blur-[2px] select-none transition-colors">
          बैंस
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col h-full px-4 md:px-16 lg:px-24 py-12 justify-center">
        
        <div className="max-w-5xl">
          <div className="flex flex-col md:flex-row items-baseline gap-4 md:gap-8 mb-6">
             <span className="font-mono text-sm tracking-widest border border-ink dark:border-paper px-2 py-1 bg-white dark:bg-ink text-ink dark:text-paper inline-block rotate-[-2deg] transition-colors">
               EST. 2024
             </span>
             <span className="font-mono text-sm tracking-widest border border-ink dark:border-paper px-2 py-1 bg-riso-yellow dark:bg-riso-teal text-ink inline-block rotate-[1deg] transition-colors">
               MUMBAI / AHMEDABAD
             </span>
          </div>

          <h1 className="font-display text-7xl md:text-9xl lg:text-[11rem] leading-[0.8] tracking-tighter uppercase mb-8 text-ink dark:text-paper transition-colors">
            <span className="block mix-blend-normal dark:mix-blend-difference">Visual</span>
            <span className="block pl-8 md:pl-24 italic font-serif text-riso-pink mix-blend-multiply dark:mix-blend-screen">Comm.</span>
            <span className="block mix-blend-normal dark:mix-blend-difference">Archive</span>
          </h1>

          <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-start max-w-2xl ml-auto mt-8 md:mt-0">
            <p className="font-mono text-sm md:text-base leading-relaxed text-justify text-ink dark:text-paper transition-colors">
              <span className="font-bold bg-ink dark:bg-paper text-white dark:text-ink px-1">WARNING:</span> This is not a user interface. This is a collection of artifacts, experiments, and errors. Constructing meaning through typography, image-making, and printed matter.
            </p>
            <div className="w-24 h-24 border-2 border-ink dark:border-paper rounded-full animate-[spin_10s_linear_infinite] flex items-center justify-center shrink-0 text-ink dark:text-paper">
               <span className="font-mono text-xs text-center">SCROLL<br/>TO<br/>EXPLORE</span>
            </div>
          </div>
        </div>

      </div>

      {/* Ticker */}
      <div className="w-full bg-ink dark:bg-paper text-paper dark:text-ink py-3 overflow-hidden whitespace-nowrap border-t-2 border-ink dark:border-paper transition-colors">
        <div className="inline-block animate-[marquee_20s_linear_infinite] font-mono text-sm font-bold tracking-widest">
           PRINT IS NOT DEAD — IT JUST MOVED — VISUAL RESEARCH — EXPERIMENTAL TYPE — ARCHIVAL FOOTAGE — PRINT IS NOT DEAD — IT JUST MOVED — VISUAL RESEARCH
        </div>
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};

export default Hero;