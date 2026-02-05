import React, { useState } from 'react';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import ProjectModal from './ProjectModal';
import { ArrowUpRight } from 'lucide-react';

const Archive: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="archive" className="min-h-screen bg-paper dark:bg-ink relative py-20 px-4 md:px-12 lg:px-20 border-b-2 border-ink dark:border-paper transition-colors duration-300 scroll-mt-28 md:scroll-mt-32">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-ink dark:border-paper pb-4 transition-colors">
         <h2 className="font-display text-8xl md:text-[10rem] leading-[0.8] text-ink dark:text-paper mix-blend-difference dark:mix-blend-normal transition-colors">
            WORK
         </h2>
         <div className="font-mono text-sm mb-2 md:mb-6 text-right text-ink dark:text-paper">
            INDEX: 001 — 00{PROJECTS.length}<br/>
            SORT: CHRONOLOGICAL
         </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-24 gap-x-12 pb-20">
        {PROJECTS.map((project, index) => (
          <div 
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className={`
              group relative cursor-pointer
              ${index === 1 ? 'md:mt-32' : ''}
              ${index === 3 ? 'md:-mt-20' : ''}
            `}
          >
            {/* Image Container with "Paste" effect */}
            <div className="relative aspect-[3/4] bg-gray-200 dark:bg-gray-800 transition-transform duration-500 ease-out group-hover:-translate-y-4 group-hover:shadow-[15px_15px_0px_0px_#1C39BB] border-2 border-ink dark:border-paper z-10">
               <img 
                 src={project.coverImage} 
                 alt={project.title} 
                 className="w-full h-full object-cover contrast-125 transition-all duration-500" 
               />
               
               {/* Overlay Noise/Texture */}
               <div className="absolute inset-0 bg-halftone dark:bg-halftone-light opacity-10 group-hover:opacity-0 transition-opacity" />
               
               {/* Hover Label */}
               <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-ink/10 dark:bg-black/30 backdrop-blur-sm">
                  <span className="bg-white dark:bg-ink text-ink dark:text-paper border border-ink dark:border-paper px-4 py-2 font-mono text-sm flex items-center gap-2">
                    VIEW ENTRY <ArrowUpRight size={16} />
                  </span>
               </div>
            </div>

            {/* Meta Data */}
            <div className="mt-4 flex flex-col items-start relative z-20">
              <span className="font-mono text-xs text-riso-blue dark:text-riso-teal mb-1">
                 {project.id.toUpperCase()} // {project.category}
              </span>
              <h3 className="font-display text-4xl uppercase leading-none text-ink dark:text-paper group-hover:text-riso-pink dark:group-hover:text-riso-pink transition-colors">
                {project.title}
              </h3>
              <div className="w-full h-px bg-ink dark:bg-paper scale-x-0 group-hover:scale-x-100 transition-transform origin-left mt-2 duration-500" />
            </div>

            {/* Decorative BG Element */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-ink/30 dark:border-paper/30 -z-10 group-hover:rotate-2 transition-transform duration-500" />
          </div>
        ))}
      </div>

      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}

    </section>
  );
};

export default Archive;