import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeadingComponent } from '../section-heading/section-heading.component';
import { projects, type Project } from '../../data/portfolio.data';
import { LanguageService, Translations } from '../../services/language.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, SectionHeadingComponent],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
})
export class ProjectsComponent {
  readonly lang = inject(LanguageService);
  projects = projects;

  getDesc(project: Project): string {
    const t = this.lang.t();
    return t[project.descKey as keyof Translations] as string;
  }

  getImageSrc(project: Project): string | null {
    if (project.localImage) return project.localImage;
    if (project.liveUrl) {
      return `https://api.microlink.io/?url=${encodeURIComponent(project.liveUrl)}&screenshot=true&meta=false&embed=screenshot.url`;
    }
    return null;
  }

  getAccentGradient(accent: Project['accent']): string {
    switch (accent) {
      case 'cyan':   return 'linear-gradient(135deg, oklch(0.82 0.17 195 / 0.7), oklch(0.45 0.10 220 / 0.4))';
      case 'violet': return 'linear-gradient(135deg, oklch(0.65 0.22 295 / 0.7), oklch(0.35 0.10 280 / 0.4))';
      default:       return 'linear-gradient(135deg, oklch(0.82 0.17 195 / 0.6), oklch(0.65 0.22 295 / 0.6))';
    }
  }

  getInitials(title: string): string {
    return title.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
  }
}
