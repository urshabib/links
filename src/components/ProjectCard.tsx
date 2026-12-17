import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import type { ProjectLink } from '../data/projects';

interface ProjectCardProps {
  project: ProjectLink;
  index: number;
  copiedId: string | null;
  onCopyUrl: (id: string, url: string) => void;
}

export function ProjectCard({ project, index, copiedId, onCopyUrl }: ProjectCardProps) {
  const [logoStage, setLogoStage] = useState<'primary' | 'fallback' | 'monogram'>('primary');

  const isCopied = copiedId === project.id;
  const currentLogoSrc = logoStage === 'primary' ? project.logoSrc : project.fallbackLogoSrc;

  const handleLogoError = () => {
    if (logoStage === 'primary') {
      setLogoStage('fallback');
    } else {
      setLogoStage('monogram');
    }
  };

  const logoContainerClass =
    project.logoFit === 'cover'
      ? 'bg-[#0E0E12]'
      : project.logoFit === 'padded-dark'
        ? 'bg-[#161113] p-1.5'
        : 'bg-[#0B0A0C] px-2 py-2.5';

  const logoImgClass =
    project.logoFit === 'cover'
      ? 'w-full h-full object-cover'
      : 'w-full h-full object-contain';

  return (
    <article
      className={`group relative flex items-center gap-3 sm:gap-4 rounded-2xl border border-zinc-200/90 dark:border-white/[0.08] bg-white/85 dark:bg-[#111115]/80 backdrop-blur-md p-3.5 sm:p-4 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-white/95 dark:hover:bg-[#16161B]/90 ${project.accentHoverBorder}`}
    >
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-w-0 flex-1 items-center gap-4 sm:gap-5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#111115]"
        aria-label={`Open ${project.name} (${project.domain}) in a new tab`}
      >
        <div
          className={`relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-xl border border-black/10 dark:border-white/[0.08] flex items-center justify-center transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${
            logoStage === 'monogram' ? project.monogramBg : logoContainerClass
          }`}
        >
          {logoStage === 'monogram' ? (
            <span className="font-display text-xl font-bold select-none" aria-hidden="true">
              {project.monogram}
            </span>
          ) : (
            <img
              src={currentLogoSrc}
              alt={`${project.name} logo`}
              referrerPolicy="no-referrer"
              loading="eager"
              onError={handleLogoError}
              className={logoImgClass}
            />
          )}
        </div>

        <div className="min-w-0 flex-1 py-0.5">
          <div className="flex items-baseline gap-2.5">
            <span className="text-xs font-medium tabular-nums text-zinc-400 dark:text-zinc-500">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h2 className="font-display text-lg sm:text-[1.15rem] font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 truncate">
              {project.name}
            </h2>
          </div>

          <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-2">
            {project.description}
          </p>

          <div className="mt-2 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-500 min-w-0">
            <span className="whitespace-nowrap shrink-0 text-zinc-600 dark:text-zinc-400 font-medium">
              {project.categoryLabel}
            </span>
            <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
              ·
            </span>
            <span className="truncate">{project.domain}</span>
          </div>
        </div>

        <div
          className={`hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-zinc-400 dark:text-zinc-500 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${project.accentIconHover}`}
          aria-hidden="true"
        >
          <ArrowUpRight className="h-5 w-5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </a>

      <button
        type="button"
        onClick={() => onCopyUrl(project.id, project.url)}
        aria-label={isCopied ? `Copied ${project.name} link` : `Copy ${project.name} link`}
        title={isCopied ? 'Copied link' : 'Copy link'}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-transparent text-zinc-400 dark:text-zinc-500 hover:border-zinc-200 dark:hover:border-white/[0.08] hover:bg-zinc-100/80 dark:hover:bg-white/[0.04] hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
      >
        {isCopied ? (
          <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </button>
    </article>
  );
}
