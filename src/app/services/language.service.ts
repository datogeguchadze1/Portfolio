import { Injectable, signal, computed, effect } from '@angular/core';

export type Lang = 'ka' | 'en';

export interface Translations {
  // Nav
  navAbout: string;
  navSkills: string;
  navProjects: string;
  navContact: string;

  // Hero
  heroTag: string;
  heroTitle2: string;
  heroBtnProjects: string;
  heroBtnContact: string;

  // About
  aboutHeading: string;
  aboutBio: string;
  aboutBio2: string;
  aboutLabelLocation: string;
  aboutLabelLearning: string;
  aboutLabelFocus: string;

  // Skills
  skillsHeading: string;

  // Projects
  projectsHeading: string;
  projectsDesc: string;

  // Contact
  contactTag: string;
  contactTitle1: string;
  contactTitle2: string;
  footerBuilt: string;

  // Project descriptions
  shopDesc: string;
  weatherDesc: string;
  everestDesc: string;
  railwayDesc: string;
  lanternDesc: string;
  codecraftDesc: string;
  veloceDesc: string;
}

const KA: Translations = {
  navAbout: 'ჩემ შესახებ',
  navSkills: 'უნარები',
  navProjects: 'პროექტები',
  navContact: 'კონტაქტი',

  heroTag: '// frontend developer',
  heroTitle2: 'Building the web.',
  heroBtnProjects: 'პროექტები',
  heroBtnContact: 'კონტაქტი',

  aboutHeading: 'ჩემ შესახებ',
  aboutBio: 'მე ვარ დათო გეგუჩაძე — Junior Fullstack Developer.',
  aboutBio2: 'ვქმნი თანამედროვე ვებ-აპლიკაციებს ფრონტენდიდან ბექენდამდე და ყოველდღე ვავითარებ პრაქტიკულ უნარებს ახალ ტექნოლოგიებთან მუშაობით.',
  aboutLabelLocation: 'მდებარეობა',
  aboutLabelLearning: 'სწავლა',
  aboutLabelFocus: 'ფოკუსი',

  skillsHeading: 'უნარები და ინსტრუმენტები',

  projectsHeading: 'პროექტები',
  projectsDesc: 'რეალური პროექტები რომლებიც ავაწყვე სწავლის პროცესში',

  contactTag: '// 04. კონტაქტი',
  contactTitle1: 'დამიკავშირდი',
  contactTitle2: '',
  footerBuilt: 'Angular 21-ით შექმნილი',

  shopDesc: 'სრულფასოვანი ონლაინ მაღაზია პროდუქტების გვერდებით, კალათით და ფილტრაციით. Angular-ზე აგებული.',
  weatherDesc: 'ამინდის პროგნოზის აპლიკაცია, რომელიც რეალურ დროში მოიპოვებს ამინდის ინფორმაციას ნებისმიერი ქალაქისთვის.',
  everestDesc: 'თანამედროვე მრავალგვერდიანი ვებსაიტი, შექმნილი HTML, CSS და JavaScript-ის გამოყენებით.',
  lanternDesc: 'ქალაქის დასათვალიერებელი თამაში თბილისისთვის: ყოველდღე სამი ახალი კვესტი რუკაზე შენს ახლოს, სამ სირთულეზე, ფოტო-დადასტურებით, რომელსაც სერვერი ამოწმებს (GPS-მანძილი, გამეორებული ფოტოს აღმოჩენა), ასევე სერიები, კვირისა და სეზონის რეიტინგები და უფასო საფეხმავლო ტურები. React-ისა და TypeScript-ის ფრონტენდი Vercel-ზე, ASP.NET Core-ის API Docker-ში, EF Core-ით და PostgreSQL-ით (Supabase).',
  codecraftDesc: 'ორენოვანი (ქართული და ინგლისური) პლატფორმა პროგრამირების სასწავლად: 172 გაკვეთილი JavaScript-ში, TypeScript-ში, React-ში, Next.js-ში, Python-ში, C#-სა და SQL-ში. კოდის რედაქტორი პირდაპირ ბრაუზერში, ტესტებით შემოწმებული სავარჯიშოები, ქვიზები, ვიზუალიზაციები და ადმინ-პანელი. Next.js და Supabase, Vercel-ზე.',
  railwayDesc: 'მატარებლის ბილეთების დაჯავშნის აპლიკაცია Angular 21-ზე: მარშრუტები და განრიგი, ვაგონში ადგილის არჩევა, რეგისტრაცია და ავტორიზაცია JWT ტოკენებით, დაცული გვერდები და HTTP interceptor.',
  veloceDesc: 'ინტერაქტიული 3D ავტო-კატალოგი 21 მანქანით: გააღე კარები, ჩაჯექი სალონში, შეცვალე ტუნინგი და გაიარე ტესტ-დრაივი სამ ტრასაზე. C# ბექენდი (ASP.NET Core, SQL Server) ანგარიშებით, ლიდერბორდით და ადმინ-პანელით.'
};

const EN: Translations = {
  navAbout: 'About',
  navSkills: 'Skills',
  navProjects: 'Projects',
  navContact: 'Contact',

  heroTag: '// frontend developer',
  heroTitle2: 'Building the web.',
  heroBtnProjects: 'View projects',
  heroBtnContact: 'Get in touch',

  aboutHeading: 'About me',
  aboutBio: "I'm Dato Geguchadze — a Junior Fullstack Developer.",
  aboutBio2: 'I build modern web applications across the frontend and backend, continuously strengthening my practical skills with new technologies.',
  aboutLabelLocation: 'Location',
  aboutLabelLearning: 'Learning',
  aboutLabelFocus: 'Focus',

  skillsHeading: 'Skills & tools',

  projectsHeading: 'Projects',
  projectsDesc: 'Real projects I built while learning — hands-on work',

  contactTag: '// 04. contact',
  contactTitle1: 'Get in',
  contactTitle2: 'touch',
  footerBuilt: 'built with Angular 21',

  shopDesc: 'A full-featured online store with product pages, shopping cart, and filtering. Built with Angular.',
  weatherDesc: 'A weather forecast app that fetches real-time weather data for any city using a REST API.',
  everestDesc: 'IT Academy Step project — a multi-page website fully responsive across all screen sizes.',
  lanternDesc: 'A gamified city-exploration app for Tbilisi: three new map quests near you every day at three difficulty levels, proven with a photo the server checks (GPS distance, reused-photo detection), plus streaks, weekly and season rankings and free walking tours. React + TypeScript frontend on Vercel, ASP.NET Core API in Docker with EF Core and PostgreSQL (Supabase).',
  codecraftDesc: 'A bilingual (English and Georgian) platform for learning to code: 172 lessons in JavaScript, TypeScript, React, Next.js, Python, C# and SQL, with an in-browser code editor, exercises checked by real tests, quizzes, visualizations and an admin CMS. Next.js and Supabase on Vercel.',
  railwayDesc: 'A train ticket booking app built with Angular 21: routes and schedules, seat selection per wagon, a full JWT auth flow with token refresh, route guards and an HTTP interceptor.',
  veloceDesc: 'An interactive 3D car catalog with 21 models: open the doors, sit inside, tune the car and test-drive it on three tracks. C# backend (ASP.NET Core, SQL Server) with accounts, a shared leaderboard and an admin panel.',
};

// Holds only a language the visitor picked with the toggle. The older 'lang' key was
// also written on a plain visit, so it can't tell a choice from the old default.
const STORAGE_KEY = 'lang-choice';

function readSavedLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'en' || saved === 'ka' ? saved : 'en';
  } catch {
    return 'en';
  }
}

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private _lang = signal<Lang>(readSavedLang());

  lang = this._lang.asReadonly();

  isGeo = computed(() => this._lang() === 'ka');

  t = computed<Translations>(() => this._lang() === 'ka' ? KA : EN);

  constructor() {
    // Keep <html lang> in sync
    effect(() => {
      document.documentElement.lang = this._lang();
    });
  }

  toggle(): void {
    const next: Lang = this._lang() === 'ka' ? 'en' : 'ka';
    this._lang.set(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage can be unavailable (private mode); the toggle still works
    }
  }
}
