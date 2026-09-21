import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeadingComponent } from '../section-heading/section-heading.component';
import { skills } from '../../data/portfolio.data';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, SectionHeadingComponent],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss'],
})
export class SkillsComponent {
  readonly lang = inject(LanguageService);

  groups = [
    { label: 'Frontend', items: skills.filter(s => s.category === 'Frontend') },
    { label: 'Backend',  items: skills.filter(s => s.category === 'Backend') },
    { label: 'Tools',    items: skills.filter(s => s.category === 'Tools') },
  ];
}
