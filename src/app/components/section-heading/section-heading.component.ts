import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="section-heading">
      <h2 class="section-title">
        <span class="section-index font-mono">{{ index }}.</span>
        {{ label }}
      </h2>
      <div class="section-line"></div>
    </div>
  `,
  styles: [`
    .section-heading {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 2.5rem;
    }
  .section-title {
  font-size: clamp(1.5rem, 7vw, 2.25rem);
  font-weight: 700;
  letter-spacing: -0.025em;
  white-space: normal;
  overflow-wrap: anywhere;
  min-width: 0;
}

.section-heading {
  min-width: 0;
}

.section-line {
  min-width: 0;
}
    .section-index {
      font-size: 1.25rem;
      color: var(--primary);
      margin-right: 0.75rem;
    }
    .section-line {
      flex: 1;
      height: 1px;
      background: linear-gradient(to right, var(--border), transparent);
    }
  `],
})
export class SectionHeadingComponent {
  @Input() index = '01';
  @Input() label = '';
}
