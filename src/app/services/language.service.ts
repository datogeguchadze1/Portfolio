import { Injectable, signal, computed } from '@angular/core';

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
  todoDesc: string;
  everestDesc: string;
  samuraiDesc: string;
  westernDesc: string;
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
  todoDesc: 'დავალებების მართვის მარტივი და მოხერხებული აპლიკაცია. ადგილობრივ მეხსიერებაში ინახავს მონაცემებს.',
  everestDesc: 'თანამედროვე მრავალგვერდიანი ვებსაიტი, შექმნილი HTML, CSS და JavaScript-ის გამოყენებით.',
  samuraiDesc: 'კინემატოგრაფიული ლენდინგ გვერდი სამურაების თემაზე — ანიმირებული სქროლი, პერსონაჟების გალერეა და ატმოსფერული დიზაინი.',
  westernDesc: 'ვესტერნის სტილის კინემატოგრაფიული საიტი — სცენარზე აგებული სთორითელინგი, სქროლ-ანიმაციები და პერსონაჟთა გალერეა.'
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
  todoDesc: 'A simple and intuitive task management app that saves data to local storage.',
  everestDesc: 'IT Academy Step project — a multi-page website fully responsive across all screen sizes.',
  samuraiDesc: 'A cinematic samurai-themed landing page with animated scroll storytelling, a character gallery, and moody visual design.',
  westernDesc: 'A cinematic western-styled site built around narrative scroll storytelling, animations, and a cast of characters.',
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private _lang = signal<Lang>('ka');

  lang = this._lang.asReadonly();

  isGeo = computed(() => this._lang() === 'ka');

  t = computed<Translations>(() => this._lang() === 'ka' ? KA : EN);

  toggle(): void {
    this._lang.update(l => l === 'ka' ? 'en' : 'ka');
  }
}
