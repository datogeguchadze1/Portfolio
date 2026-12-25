export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Tools';
}

export interface Project {
  title: string;
  descKey: 'lanternDesc' | 'codecraftDesc' | 'veloceDesc' | 'railwayDesc' | 'shopDesc' | 'weatherDesc' | 'everestDesc';
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  accent: 'cyan' | 'violet' | 'mixed';
  localImage?: string;
}

export const profile = {
  name: 'Dato Geguchadze',
  role: 'Junior Fullstack Developer',
  location: 'Georgia',
  learning: 'Full Stack @ IT Academy Step',
  email: 'datogeguchadze304@gmail.com',
  github: 'https://github.com/datogeguchadze1',
};

export const skills: Skill[] = [
  { name: 'Angular',       category: 'Frontend' },
  { name: 'React',         category: 'Frontend' },
  { name: 'TypeScript',    category: 'Frontend' },
  { name: 'JavaScript',    category: 'Frontend' },
  { name: 'RxJS',          category: 'Frontend' },
  { name: 'HTML5',         category: 'Frontend' },
  { name: 'CSS3',          category: 'Frontend' },
  { name: 'SCSS',          category: 'Frontend' },
  { name: 'C#',            category: 'Backend' },
  { name: 'ASP.NET Core',  category: 'Backend' },
  { name: 'EF Core',       category: 'Backend' },
  { name: 'SQL Server',    category: 'Backend' },
  { name: 'REST API',      category: 'Backend' },
  { name: 'Git',           category: 'Tools' },
  { name: 'VS Code',       category: 'Tools' },
  { name: 'Visual Studio', category: 'Tools' },
  { name: 'n8n',           category: 'Tools' },
  { name: 'Claude Code',   category: 'Tools' },
];

export const projects: Project[] = [
  {
    title: 'Lantern',
    descKey: 'lanternDesc',
    liveUrl: 'https://lanternquest-theta.vercel.app/',
    repoUrl: 'https://github.com/datogeguchadze1/CityExplorer',
    localImage: 'lantern-preview.png',
    tags: ['React', 'TypeScript', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Docker'],
    accent: 'mixed',
  },
  {
    title: 'CodeCraft',
    descKey: 'codecraftDesc',
    tags: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    liveUrl: 'https://codecraft-kappa-ten.vercel.app/',
    repoUrl: 'https://github.com/datogeguchadze1/LR',
    localImage: 'codecraft-preview.png',
    accent: 'violet',
  },
  {
    title: 'VELOCE Garage',
    descKey: 'veloceDesc',
    tags: ['JavaScript', 'Three.js', 'C#', 'ASP.NET Core', 'SQL Server'],
    liveUrl: 'https://datogeguchadze1.github.io/CarHub/',
    repoUrl: 'https://github.com/datogeguchadze1/CarHub',
    localImage: 'veloce-preview.png',
    accent: 'cyan',
  },
  {
    title: 'Railway Booking',
    descKey: 'railwayDesc',
    tags: ['Angular', 'TypeScript', 'RxJS', 'SCSS'],
    liveUrl: 'https://dato-railway.netlify.app/',
    repoUrl: 'https://github.com/datogeguchadze1/railway',
    accent: 'violet',
  },
  {
    title: 'Shop App',
    descKey: 'shopDesc',
    tags: ['Angular', 'TypeScript', 'SCSS'],
    liveUrl: 'https://step-shop-v1.netlify.app/',
    repoUrl: 'https://github.com/datogeguchadze1/shop-app-final',
    localImage: 'shop-preview.png',
    accent: 'mixed',
  },
  {
    title: 'Weather App',
    descKey: 'weatherDesc',
    tags: ['JavaScript', 'REST API', 'CSS'],
    liveUrl: 'https://test-weather-website-v1.netlify.app/',
    localImage: 'weather-preview.png',
    accent: 'cyan',
  },
  {
    title: 'Everest Project',
    descKey: 'everestDesc',
    tags: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://step-everest-v1.netlify.app/',
    repoUrl: 'https://github.com/datogeguchadze1/everrest',
    accent: 'violet',
  },
];
