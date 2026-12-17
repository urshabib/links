export type ProjectCategory = 'all' | 'music' | 'watch' | 'access';

export interface ProjectLink {
  id: string;
  name: string;
  url: string;
  domain: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  description: string;
  logoSrc: string;
  fallbackLogoSrc: string;
  logoFit: 'cover' | 'padded-dark' | 'wordmark-dark';
  accentHoverBorder: string;
  accentIconHover: string;
  monogram: string;
  monogramBg: string;
}

export const PROFILE_AVATAR_SRC = './assets/aistudio/Screenshot_20261217_195032_Gallery_78f610e5.jpg';

export const PROJECTS: ProjectLink[] = [
  {
    id: 'mouziketna',
    name: 'Mouziketna',
    url: 'https://mouziketna-amrb.onrender.com',
    domain: 'mouziketna-amrb.onrender.com',
    category: 'music',
    categoryLabel: 'Music Streaming',
    description: 'Music streaming platform with synced lyrics and offline listening.',
    logoSrc: './logos/mouziketna.svg',
    fallbackLogoSrc: 'https://mouziketna-amrb.onrender.com/icon-192.png',
    logoFit: 'cover',
    accentHoverBorder: 'hover:border-orange-500/45 dark:hover:border-orange-500/40',
    accentIconHover: 'group-hover:text-orange-600 dark:group-hover:text-orange-400',
    monogram: 'M',
    monogramBg: 'bg-[#1A110B] text-orange-400',
  },
  {
    id: 'talfzetna',
    name: 'Talfzetna',
    url: 'https://talfzetna.onrender.com/',
    domain: 'talfzetna.onrender.com',
    category: 'watch',
    categoryLabel: 'Movies & TV Shows',
    description: 'Ad-free cinema, movies, TV series, and live watch parties.',
    logoSrc: './logos/talfzetna.png',
    fallbackLogoSrc: 'https://talfzetna.onrender.com/pwa-192x192.png',
    logoFit: 'padded-dark',
    accentHoverBorder: 'hover:border-red-600/45 dark:hover:border-red-500/40',
    accentIconHover: 'group-hover:text-red-600 dark:group-hover:text-red-400',
    monogram: 'T',
    monogramBg: 'bg-[#1D0D0F] text-red-400',
  },
  {
    id: 'netflixna',
    name: 'Netflixna',
    url: 'https://netflixna.urshabib.workers.dev',
    domain: 'netflixna.urshabib.workers.dev',
    category: 'access',
    categoryLabel: 'Netflix Access',
    description: 'Portal giving out free Netflix accounts and quick setup guides.',
    logoSrc: './logos/netflixna.png',
    fallbackLogoSrc: 'https://netflixna.urshabib.workers.dev/src/logo.png',
    logoFit: 'wordmark-dark',
    accentHoverBorder: 'hover:border-red-500/45 dark:hover:border-red-500/40',
    accentIconHover: 'group-hover:text-red-600 dark:group-hover:text-red-400',
    monogram: 'N',
    monogramBg: 'bg-[#120A0B] text-white',
  },
  {
    id: 'turkish-tv',
    name: 'Turkish TV',
    url: 'https://rhayma.onrender.com/',
    domain: 'rhayma.onrender.com',
    category: 'watch',
    categoryLabel: 'Turkish TV Shows',
    description: 'Dedicated streaming platform for Turkish series and dramas.',
    logoSrc: './logos/rhayma.svg',
    fallbackLogoSrc: 'https://rhayma.onrender.com/icon.svg',
    logoFit: 'cover',
    accentHoverBorder: 'hover:border-rose-600/45 dark:hover:border-rose-500/40',
    accentIconHover: 'group-hover:text-rose-600 dark:group-hover:text-rose-400',
    monogram: 'T',
    monogramBg: 'bg-[#181216] text-rose-400',
  },
];

export const CATEGORY_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'watch', label: 'Watch' },
  { id: 'music', label: 'Music' },
  { id: 'access', label: 'Access' },
];
