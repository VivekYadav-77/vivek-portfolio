import { colorStyles } from '../../constants/projects';

export default function ProjectCard({ project }) {
  const { title, subtitle, description, tags, number, color, link, liveLink, image, offset } = project;
  
  // 2. Select the correct color theme based on the project's color property
  // We use a fallback to 'primary' just in case an invalid color is passed
  const theme = colorStyles[color] || colorStyles.primary;

  return (
    <div className={`group relative${offset ? ' md:mt-24' : ''}`}>
      <div className="isometric-card bg-surface-container border border-white/5 overflow-hidden rounded-lg">
        <img
          className="w-full aspect-video object-cover grayscale transition-all duration-700"
          src={image}
          alt={title}
        />
        <div className="absolute inset-0 glass-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-center p-8 bg-black/80">
          
          {/* 3. Apply the statically defined Tailwind classes from the theme object */}
          <h3 className={`font-headline font-black text-3xl tracking-tight uppercase ${theme.text} mb-4`}>{title}</h3>
          <p className="font-body text-sm text-on-surface mb-6 leading-relaxed">{description}</p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {tags.map(tag => (
              <span key={tag} className={`px-3 py-1 ${theme.bg10} border ${theme.border20} ${theme.text} text-[10px] uppercase font-bold rounded`}>
                {tag}
              </span>
            ))}
          </div>
          
          <div className="flex gap-4 mt-2">
            <a 
              href={link} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`flex-1 flex justify-center items-center gap-2 py-2 px-4 border ${theme.border} ${theme.text} ${theme.hoverBg10} transition-colors uppercase text-xs font-bold tracking-widest rounded`}
            >
              Repo <span className="material-symbols-outlined text-sm">code</span>
            </a>
            <a 
              href={liveLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`flex-1 flex justify-center items-center gap-2 py-2 px-4 ${theme.bg} text-black hover:opacity-90 transition-opacity uppercase text-xs font-bold tracking-widest rounded`}
            >
              Visit <span className="material-symbols-outlined text-sm">open_in_new</span>
            </a>
          </div>

        </div>
        <div className="p-8 group-hover:opacity-0 transition-opacity">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-headline font-black text-3xl tracking-tight uppercase">{title}</h3>
            <span className={`font-label text-xs ${theme.text} border ${theme.border30} px-2 py-1`}>{number}</span>
          </div>
          <p className="font-body text-sm text-outline mb-2 leading-relaxed">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}
