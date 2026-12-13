import { Component, inject, signal } from '@angular/core';
import { profile } from '../../data/portfolio.data';
import { LanguageService } from '../../services/language.service';

const THEME_KEY = 'theme';

@Component({
  selector: 'app-nav',
  standalone: true,
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.scss'],
  host: {
    '(document:keydown.escape)': 'closeMenu()',
  },
})
export class NavComponent {
  readonly lang = inject(LanguageService);

  firstName = profile.name.split(' ')[0].toLowerCase();
  github = profile.github;

  // The inline script in index.html applies the saved theme before Angular starts,
  // so the page never flashes the wrong colors. Read the state back from <body>.
  isDark = signal(!document.body.classList.contains('light-theme'));
  menuOpen = signal(false);

  navLinks = [
    { href: '#about',    key: 'navAbout',    index: '01' },
    { href: '#skills',   key: 'navSkills',   index: '02' },
    { href: '#projects', key: 'navProjects', index: '03' },
    { href: '#contact',  key: 'navContact',  index: '04' },
  ] as const;

  toggleTheme(): void {
    const dark = !this.isDark();
    this.isDark.set(dark);
    document.body.classList.toggle('light-theme', !dark);
    try {
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    } catch {
      // storage can be unavailable (private mode); the toggle still works
    }
  }

  toggleLang(): void {
    this.lang.toggle();
  }

  toggleMenu(): void {
    this.menuOpen.update(open => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
