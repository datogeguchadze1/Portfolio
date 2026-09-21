import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CursorSpotlightComponent } from './components/cursor-spotlight/cursor-spotlight.component';
import { NavComponent } from './components/nav/nav.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ContactComponent } from './components/contact/contact.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    CursorSpotlightComponent,
    NavComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ProjectsComponent,
    ContactComponent,
  ],
  template: `
    <!-- Cursor spotlight effect (fixed, behind content) -->
    <app-cursor-spotlight />

    <!-- Navigation -->
    <app-nav />

    <!-- Page sections -->
    <main>
      <app-hero />
      <app-about />
      <app-skills />
      <app-projects />
      <app-contact />
    </main>
  `,
  styles: [`
    main {
      position: relative;
      z-index: 2;
    }
  `]
})
export class AppComponent {}
