import React from 'react';

const About: React.FC = () => {
  return (
    <section id="profile" className="w-full border-b-2 border-ink dark:border-paper relative bg-paper dark:bg-ink transition-colors duration-300">
      <div className="grid grid-cols-1 md:grid-cols-12 min-h-screen">
        
        {/* Left Col: Sticky Header */}
        <div className="col-span-1 md:col-span-4 p-8 md:p-12 border-b md:border-b-0 md:border-r border-ink dark:border-paper bg-riso-yellow/10 dark:bg-riso-blue/10 transition-colors">
          <div className="sticky top-32">
            <h2 className="font-display text-6xl md:text-8xl mb-8 uppercase text-ink dark:text-paper transition-colors">
              Profile
            </h2>
            <div className="w-full aspect-[3/4] border-2 border-ink dark:border-paper relative overflow-hidden group transition-all duration-500">
                <img 
                  src="https://i.postimg.cc/bJ5C690n/me.jpg" 
                  alt="Portrait" 
                  className="object-cover w-full h-full dark:opacity-80 transition-all" 
                />
                <div className="absolute inset-0 bg-halftone dark:bg-halftone-light opacity-20 dark:opacity-10 pointer-events-none"></div>
                <div className="absolute inset-0 bg-riso-pink/20 mix-blend-multiply dark:mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="mt-4 font-mono text-xs flex justify-between border-t border-ink dark:border-paper pt-2 text-ink dark:text-paper">
              <span>SCAN_ID: 083391</span>
              <span>LOC: IN</span>
            </div>
          </div>
        </div>

        {/* Right Col: Editorial Text */}
        <div className="col-span-1 md:col-span-8 p-8 md:p-24 flex flex-col justify-center">
          <div className="prose prose-lg md:prose-xl font-serif max-w-none text-ink dark:text-paper">
             <p className="indent-12 text-2xl md:text-4xl leading-snug mb-12 selection:bg-riso-blue selection:text-white dark:selection:bg-riso-pink">
               My practice explores the tactile boundary between digital precision and analog decay. I am obsessed with the <span className="italic">mistake</span>—the ink bleed, the paper jam, the pixel rot.
             </p>
             
             <div className="columns-1 md:columns-2 gap-12 font-mono text-sm leading-relaxed text-justify space-y-6">
               <p>
                 As a Visual Communication student, I reject the sanitization of modern web design. I believe screens should have texture, weight, and friction. My work borrows heavily from the brutalist architecture of New Delhi and the chaotic street typography of Mumbai.
               </p>
               <p>
                 <span className="bg-riso-pink text-white px-1">METHODOLOGY:</span>
                 I often start by designing digitally, printing the work, physically manipulating it (folding, scanning, tearing), and then bringing it back into the digital realm. This cyclical process ensures that every pixel carries the ghost of a physical object.
               </p>
               <p>
                  Tools are merely vehicles. Whether it is code, camera, or copier, the goal remains the same: to disrupt passive consumption and demand active looking.
               </p>
             </div>

             <div className="mt-16 border-t-2 border-ink dark:border-paper pt-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                   <h4 className="font-display text-xl mb-2">Education</h4>
                   <ul className="font-mono text-xs space-y-1 list-square pl-4">
                     <li>B.Des Visual Comm.</li>
                     <li>UID </li>
                   </ul>
                </div>
                <div>
                   <h4 className="font-display text-xl mb-2">Focus</h4>
                   <ul className="font-mono text-xs space-y-1 list-square pl-4">
                     <li>Editorial</li>
                     <li>Typography</li>
                     <li>Art Direction</li>
                   </ul>
                </div>
                <div>
                   <h4 className="font-display text-xl mb-2">Tools</h4>
                   <ul className="font-mono text-xs space-y-1 list-square pl-4">
                     <li>Adobe Suite</li>
                     <li>Processing</li>
                     <li>Risograph</li>
                   </ul>
                </div>
             </div>
          </div>
        </div>

      </div>
      
      {/* Decorative Stamp */}
      <div className="absolute bottom-8 right-8 w-32 h-32 border border-ink dark:border-paper rounded-full flex items-center justify-center p-4 rotate-12 opacity-50 mix-blend-multiply dark:mix-blend-screen pointer-events-none hidden md:flex text-ink dark:text-paper transition-colors">
         <div className="text-center font-mono text-[0.6rem] uppercase leading-tight">
            Official<br/>Archive<br/>Verified<br/>2024
         </div>
      </div>
    </section>
  );
};

export default About;