export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Tools';
}

export interface Project {
  title: string;
  descKey: string;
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
  { name: 'Angular',      category: 'Frontend' },
  { name: 'JavaScript',   category: 'Frontend' },
  { name: 'HTML5',        category: 'Frontend' },
  { name: 'CSS3',         category: 'Frontend' },
  { name: 'SCSS',         category: 'Frontend' },
  { name: 'TypeScript',   category: 'Frontend' },
  { name: 'C#',           category: 'Backend' },
  { name: 'Git',          category: 'Tools' },
  { name: 'VS Code',      category: 'Tools' },
  { name: 'Visual Studio',category: 'Tools' },
  { name: 'n8n',          category: 'Tools' },
  { name: 'REST API',     category: 'Backend' },
];

export const projects: Project[] = [
  {
    title: 'Shop App',
    descKey: 'shopDesc',
    tags: ['Angular', 'TypeScript', 'SCSS'],
    liveUrl: 'https://step-shop-v1.netlify.app/',
    localImage: 'shop-preview.png',
    accent: 'cyan',
  },
  {
    title: 'Weather App',
    descKey: 'weatherDesc',
    tags: ['JavaScript', 'REST API', 'CSS'],
    liveUrl: 'https://test-weather-website-v1.netlify.app/',
    localImage: 'weather-preview.png',
    accent: 'violet',
  },
  {
    title: 'Todo App',
    descKey: 'todoDesc',
    tags: ['JavaScript', 'HTML', 'CSS'],
    liveUrl: 'https://homework-todo-v1.netlify.app/',
    accent: 'mixed',
  },
  {
    title: 'Everest Project',
    descKey: 'everestDesc',
    tags: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://step-everest-v1.netlify.app/',
    accent: 'cyan',
  },
  {
    title: 'LAST — Samurai',
    descKey: 'samuraiDesc',
    tags: ['HTML', 'CSS', 'TypeScript'],
    liveUrl: 'https://samurai-project.netlify.app/',
    accent: 'violet',
  },
  {
    title: 'Dust & Reckoning',
    descKey: 'westernDesc',
    tags: ['HTML', 'CSS', 'TypeScript'],
    liveUrl: 'https://western-style.netlify.app/',
    accent: 'mixed',
  },
];
