import { useEffect, useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { PROFILE_AVATAR_SRC, PROJECTS } from './data/projects';
import { ProjectCard } from './components/ProjectCard';
import { AmbientBackground } from './components/AmbientBackground';

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below if clipboard API is blocked inside iframe
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('habib-hub-theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('habib-hub-theme', theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyUrl = async (id: string, url: string) => {
    const copied = await copyTextSafe(url);
    if (!copied) return;
    setCopiedId(id);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  return (
    <div className="relative min-h-screen bg-[#FAFAFA] text-zinc-900 dark:bg-[#08080A] dark:text-zinc-100 transition-colors duration-200 flex flex-col">
      <AmbientBackground />

      {/* Minimal Top Utility Bar — Theme Toggle Only */}
      <header className="relative z-10 mx-auto flex w-full max-w-[640px] items-center justify-end px-5 sm:px-6 pt-6 pb-2">
        <button
          type="button"
          onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200/90 dark:border-white/[0.08] bg-white/80 dark:bg-[#111115]/80 backdrop-blur-md text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-zinc-300 dark:hover:border-white/[0.16] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </header>

      {/* Centered Vertical Linktree Hub */}
      <main className="relative z-10 mx-auto w-full max-w-[640px] flex-1 px-5 sm:px-6 pt-2 pb-16 sm:pt-4 sm:pb-20">
        {/* Profile Header */}
        <section className="flex flex-col items-center text-center">
          <div className="relative h-28 w-28 sm:h-32 sm:w-32 overflow-hidden rounded-full border-2 border-zinc-200/90 dark:border-white/[0.12] bg-[#111115] shadow-md">
            {avatarFailed ? (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-950 font-display text-3xl font-bold text-zinc-100">
                H
              </div>
            ) : (
              <img
                src={PROFILE_AVATAR_SRC}
                alt="Habib"
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="h-full w-full object-cover object-top"
              />
            )}
          </div>

          <h1 className="mt-5 font-display text-3xl sm:text-[2.15rem] font-bold tracking-tight text-zinc-950 dark:text-zinc-50 leading-[1.12] [text-wrap:balance]">
            Habib&apos;s Hub
          </h1>

          <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
            All my streaming platforms in one place — music, cinema, Turkish dramas, and shared
            access.
          </p>

          <div className="mt-3.5 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="tabular-nums font-medium text-zinc-700 dark:text-zinc-300">
              {PROJECTS.length} Projects
            </span>
            <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
              ·
            </span>
            <span>Music &amp; Streaming</span>
          </div>
        </section>

        {/* Project Link Cards Directly Under Profile */}
        <section aria-label="Project links" className="mt-8 sm:mt-10 flex flex-col gap-3.5">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              copiedId={copiedId}
              onCopyUrl={handleCopyUrl}
            />
          ))}

          {/* More Coming Soon Teaser */}
          <div className="mt-1 flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300/80 dark:border-white/[0.1] bg-white/45 dark:bg-[#111115]/45 backdrop-blur-sm px-6 py-5 text-center">
            <p className="font-display text-sm font-semibold tracking-wide text-zinc-700 dark:text-zinc-300">
              More coming soon...
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-500">
              New platforms and projects are in the works.
            </p>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-10 mx-auto w-full max-w-[640px] border-t border-zinc-200/70 dark:border-white/[0.06] px-5 sm:px-6 py-6">
        <div className="flex flex-col items-center justify-between gap-2 text-xs text-zinc-500 sm:flex-row">
          <span>Habib&apos;s Hub</span>
          <span>Tap any card to open the platform in a new tab</span>
        </div>
      </footer>
    </div>
  );
}
