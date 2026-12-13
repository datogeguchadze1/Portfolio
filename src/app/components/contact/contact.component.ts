import { Component, inject } from '@angular/core';
import { profile } from '../../data/portfolio.data';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
})
export class ContactComponent {
  readonly lang = inject(LanguageService);
  email    = profile.email;
  github   = profile.github;
  name     = profile.name;
  year     = new Date().getFullYear();
}
