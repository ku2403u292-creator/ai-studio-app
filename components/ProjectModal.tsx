import React, { useEffect, useRef } from 'react';
import { Project } from '../types';
import { X } from 'lucide-react';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-paper dark:bg-ink flex flex-col animate-[fadeIn_0.3s_ease-out] text-ink dark:text-paper transition-colors duration-300">
      {/* Header / Controls */}
      <div className="w-full h-16 border-b border-ink dark:border-paper flex justify-between items-center px-4 md:px-8 bg-paper dark:bg-ink z-10 shrink-0">
        <div className="font-mono text-xs md:text-sm tracking-widest">
          ARCHIVE_REF: {project.id.toUpperCase()} // {project.year}
        </div>
        <button 
          onClick={onClose}
          className="group flex items-center gap-2 hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink px-4 py-2 transition-colors border border-transparent hover:border-ink dark:hover:border-paper"
        >
          <span className="font-mono text-xs hidden md:inline">CLOSE_VIEW</span>
          <X size={20} />
        </button>
      </div>

      {/* Main Content Area - Scrollable */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-0">
        <div className="max-w-7xl mx-auto min-h-full flex flex-col md:flex-row">
          
          {/* Sidebar Info - Sticky on Desktop */}
          <div className="w-full md:w-1/3 lg:w-1/4 md:border-r border-ink dark:border-paper p-6 md:p-12 md:sticky md:top-0 md:h-fit">
            <h1 className="font-display text-6xl md:text-7xl leading-[0.85] uppercase mb-8 break-words text-ink dark:text-paper mix-blend-multiply dark:mix-blend-normal">
              {project.title}
            </h1>
            
            <div className="space-y-8 font-mono text-sm text-ink dark:text-paper">
              <div>
                <span className="block text-ink/50 dark:text-paper/50 text-xs mb-1">CATEGORY</span>
                {project.category}
              </div>
              
              <div>
                <span className="block text-ink/50 dark:text-paper/50 text-xs mb-1">CONTEXT</span>
                <p className="font-serif text-lg leading-relaxed">{project.description}</p>
              </div>

              <div>
                <span className="block text-ink/50 dark:text-paper/50 text-xs mb-2">TAGS</span>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="border border-ink dark:border-paper px-2 py-0.5 text-xs">
                      {tag.toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Visual Feed */}
          <div className="w-full md:w-2/3 lg:w-3/4 bg-paper dark:bg-ink relative">
             <div className="flex flex-col">
                {/* Cover - Full Bleed */}
                <div className="w-full relative group overflow-hidden border-b border-ink dark:border-paper">
                    <img 
                      src={project.coverImage} 
                      alt={project.title} 
                      className="w-full h-auto object-cover contrast-125 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-riso-blue mix-blend-multiply dark:mix-blend-color opacity-20 pointer-events-none" />
                </div>

                {/* Additional Images with varied layout */}
                {project.images.map((img, idx) => (
                  <div 
                    key={idx} 
                    className={`
                      w-full relative border-b border-ink dark:border-paper p-4 md:p-12
                      ${idx % 2 === 0 ? 'bg-paper dark:bg-ink' : 'bg-paper dark:bg-ink'}
                    `}
                  >
                     <div className={`
                       relative
                       ${idx % 2 !== 0 ? 'md:w-4/5 md:ml-auto' : 'md:w-5/6'}
                       ${idx % 3 === 0 ? 'rotate-1' : idx % 3 === 1 ? '-rotate-1' : 'rotate-0'}
                     `}>
                        <img 
                          src={img} 
                          alt={`Detail ${idx}`} 
                          className="w-full h-auto shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] dark:shadow-[10px_10px_0px_0px_rgba(255,255,255,0.2)] border-2 border-ink dark:border-paper"
                        />
                        <div className="absolute -bottom-6 -left-6 font-mono text-xs bg-white dark:bg-ink text-ink dark:text-paper border border-ink dark:border-paper px-2 py-1 rotate-[-2deg]">
                          FIG. {idx + 1}
                        </div>
                     </div>
                  </div>
                ))}

                {/* Footer of modal */}
                <div className="p-12 md:p-24 bg-riso-pink text-white flex flex-col justify-center items-center text-center border-b border-ink dark:border-paper">
                  <h3 className="font-display text-4xl mb-4">END OF RECORD</h3>
                  <button onClick={onClose} className="font-mono text-sm underline decoration-2 underline-offset-4 hover:bg-white hover:text-riso-pink px-4 py-2 transition-colors text-white">
                    RETURN TO ARCHIVE
                  </button>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProjectModal;