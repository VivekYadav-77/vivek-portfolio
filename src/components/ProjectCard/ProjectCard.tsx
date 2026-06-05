import { IProjectDoc } from "@/types";

interface ProjectCardProps {
  project: IProjectDoc;
  index: number;
}

const colorStyles: Record<string, any> = {
  primary: {
    text: 'text-primary', bg: 'bg-primary', bg10: 'bg-primary/10',
    border: 'border-primary', border20: 'border-primary/20', border30: 'border-primary/30',
    hoverBg10: 'hover:bg-primary/10'
  },
  secondary: {
    text: 'text-secondary', bg: 'bg-secondary', bg10: 'bg-secondary/10',
    border: 'border-secondary', border20: 'border-secondary/20', border30: 'border-secondary/30',
    hoverBg10: 'hover:bg-secondary/10'
  },
  tertiary: {
    text: 'text-tertiary', bg: 'bg-tertiary', bg10: 'bg-tertiary/10',
    border: 'border-tertiary', border20: 'border-tertiary/20', border30: 'border-tertiary/30',
    hoverBg10: 'hover:bg-tertiary/10'
  },
  error: {
    text: 'text-error', bg: 'bg-error', bg10: 'bg-error/10',
    border: 'border-error', border20: 'border-error/20', border30: 'border-error/30',
    hoverBg10: 'hover:bg-error/10'
  }
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const { title, subtitle, description, tags, color, githubUrl, liveUrl, imageUrl } = project;
  
  // Use index to format the project number like '01', '02', etc.
  const numberStr = (index + 1).toString().padStart(2, '0');
  
  // Offset every alternating card down on desktop to create a masonry-like effect
  const offset = index % 2 !== 0;

  // Use a fallback to 'primary' just in case an invalid color is passed
  const theme = colorStyles[color] || colorStyles.primary;

  return (
    <div className={`group relative${offset ? ' md:mt-24' : ''}`}>
      <div className="isometric-card bg-surface-container border border-outline/20 overflow-hidden rounded-lg">
        <img
          className="w-full aspect-video object-cover grayscale transition-all duration-700"
          src={imageUrl}
          alt={title}
        />
        <div className="absolute inset-0 glass-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-center p-8 bg-black/80">
          
          <h3 className={`font-headline font-black text-3xl tracking-tight uppercase ${theme.text} mb-4`}>{title}</h3>
          <p className="font-body text-sm text-on-surface mb-6 leading-relaxed line-clamp-3">{description}</p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {(tags || []).map(tag => (
              <span key={tag} className={`px-3 py-1 ${theme.bg10} border ${theme.border20} ${theme.text} text-[10px] uppercase font-bold rounded`}>
                {tag}
              </span>
            ))}
          </div>
          
          <div className="flex gap-4 mt-2">
            {githubUrl && (
              <a 
                href={githubUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`flex-1 flex justify-center items-center gap-2 py-2 px-4 border ${theme.border} ${theme.text} ${theme.hoverBg10} transition-colors uppercase text-xs font-bold tracking-widest rounded`}
              >
                Repo <span className="material-symbols-outlined text-sm">code</span>
              </a>
            )}
            {liveUrl && (
              <a 
                href={liveUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`flex-1 flex justify-center items-center gap-2 py-2 px-4 ${theme.bg} text-on-primary hover:opacity-90 transition-opacity uppercase text-xs font-bold tracking-widest rounded`}
              >
                Visit <span className="material-symbols-outlined text-sm">open_in_new</span>
              </a>
            )}
          </div>

        </div>
        <div className="p-8 group-hover:opacity-0 transition-opacity">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-headline font-black text-3xl tracking-tight uppercase text-on-surface">{title}</h3>
            <span className={`font-label text-xs ${theme.text} border ${theme.border30} px-2 py-1`}>{numberStr}</span>
          </div>
          <p className="font-body text-sm text-on-surface-variant mb-2 leading-relaxed">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}
