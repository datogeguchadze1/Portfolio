import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { profile } from '../../data/portfolio.data';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.scss'],
})
export class NavComponent {
  readonly lang = inject(LanguageService);

  firstName = profile.name.split(' ')[0].toLowerCase();
  github = profile.github;
  isDark = true;

  navLinks = [
    { href: '#about',    key: 'navAbout',    index: '01' },
    { href: '#skills',   key: 'navSkills',   index: '02' },
    { href: '#projects', key: 'navProjects', index: '03' },
    { href: '#contact',  key: 'navContact',  index: '04' },
  ] as const;

  toggleTheme(): void {
    this.isDark = !this.isDark;
    document.body.classList.toggle('light-theme', !this.isDark);
  }

  toggleLang(): void {
    this.lang.toggle();
  }
}
