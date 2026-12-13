import { Component, OnInit, signal, inject } from '@angular/core';
import { profile } from '../../data/portfolio.data';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss'],
})
export class HeroComponent implements OnInit {
  readonly lang = inject(LanguageService);
  name = profile.name;
  email = profile.email;
  visible = signal(false);

codeLines = [
    { indent: 0, tokens: [{ t: 'const', c: 'kw' }, { t: ' developer', c: 'var' }, { t: ' = {', c: 'fg' }] },
    { indent: 1, tokens: [{ t: 'name', c: 'prop' }, { t: ': ', c: 'dim' }, { t: `"${profile.name}"`, c: 'str' }, { t: ',', c: 'dim' }] },
    { indent: 1, tokens: [{ t: 'role', c: 'prop' }, { t: ': ', c: 'dim' }, { t: `"${profile.role}"`, c: 'str' }, { t: ',', c: 'dim' }] },
    { indent: 1, tokens: [{ t: 'stack', c: 'prop' }, { t: ': [', c: 'dim' }] },
    { indent: 2, tokens: [{ t: '"Angular"', c: 'str' }, { t: ', ', c: 'dim' }, { t: '"React"', c: 'str' }, { t: ', ', c: 'dim' }, { t: '"TypeScript"', c: 'str' }, { t: ',', c: 'dim' }] },
    { indent: 2, tokens: [{ t: '"JavaScript"', c: 'str' }, { t: ', ', c: 'dim' }, { t: '"RxJS"', c: 'str' }, { t: ', ', c: 'dim' }, { t: '"HTML"', c: 'str' }, { t: ',', c: 'dim' }] },
    { indent: 2, tokens: [{ t: '"CSS"', c: 'str' }, { t: ', ', c: 'dim' }, { t: '"SCSS"', c: 'str' }, { t: ', ', c: 'dim' }, { t: '"C#"', c: 'str' }, { t: ',', c: 'dim' }] },
    { indent: 2, tokens: [{ t: '"ASP.NET Core"', c: 'str' }, { t: ', ', c: 'dim' }, { t: '"EF Core"', c: 'str' }, { t: ',', c: 'dim' }] },
    { indent: 2, tokens: [{ t: '"SQL Server"', c: 'str' }, { t: ', ', c: 'dim' }, { t: '"n8n"', c: 'str' }] },
    { indent: 1, tokens: [{ t: '],', c: 'dim' }] },
    { indent: 1, tokens: [{ t: 'learning', c: 'prop' }, { t: ': ', c: 'dim' }, { t: 'true', c: 'kw' }, { t: ',', c: 'dim' }] },
    { indent: 1, tokens: [{ t: 'available', c: 'prop' }, { t: ': ', c: 'dim' }, { t: 'true', c: 'kw' }, { t: ',', c: 'dim' }] },
    { indent: 0, tokens: [{ t: '};', c: 'fg' }] },
  ];
  ngOnInit() {
    setTimeout(() => this.visible.set(true), 50);
  }

  getIndent(n: number): string {
    return '  '.repeat(n);
  }
}
