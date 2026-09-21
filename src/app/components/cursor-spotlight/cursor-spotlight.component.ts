import {
  Component,
  OnInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  AfterViewInit,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cursor-spotlight',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cursor-spotlight.component.html',
  styleUrls: ['./cursor-spotlight.component.scss'],
})
export class CursorSpotlightComponent implements AfterViewInit, OnDestroy {
  @ViewChild('spotlightEl') spotlightEl!: ElementRef<HTMLDivElement>;

  active = signal(false);

  private target = { x: 0, y: 0 };
  private current = { x: 0, y: 0 };
  private rafId: number | null = null;
  private driftId: number | null = null;

  private onMove = (e: MouseEvent) => {
    this.target.x = e.clientX;
    this.target.y = e.clientY;
    if (!this.active()) this.active.set(true);
  };

  private onLeave = () => this.active.set(false);
  private onEnter = () => this.active.set(true);

  ngAfterViewInit(): void {
    const el = this.spotlightEl.nativeElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(hover: none)').matches;

    this.target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    this.current = { ...this.target };
    el.style.setProperty('--mx', `${this.current.x}px`);
    el.style.setProperty('--my', `${this.current.y}px`);

    if (reduceMotion) {
      this.active.set(true);
      return;
    }

    // Lerp animation loop — moves spotlight smoothly toward cursor
    const tick = () => {
      // Linear interpolation: move 15% of the remaining distance each frame
      // This creates the smooth "trailing" effect
      this.current.x += (this.target.x - this.current.x) * 0.15;
      this.current.y += (this.target.y - this.current.y) * 0.15;
      el.style.setProperty('--mx', `${this.current.x}px`);
      el.style.setProperty('--my', `${this.current.y}px`);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);

    // Touch devices: drift animation instead of following cursor
    if (coarsePointer) {
      this.active.set(true);
      let t = 0;
      const drift = () => {
        t += 0.006;
        this.target = {
          x: window.innerWidth / 2 + Math.cos(t) * window.innerWidth * 0.3,
          y: window.innerHeight / 2 + Math.sin(t * 1.3) * window.innerHeight * 0.25,
        };
        this.driftId = requestAnimationFrame(drift);
      };
      this.driftId = requestAnimationFrame(drift);
      return;
    }

    window.addEventListener('mousemove', this.onMove);
    document.addEventListener('mouseleave', this.onLeave);
    document.addEventListener('mouseenter', this.onEnter);
  }

  ngOnDestroy(): void {
    window.removeEventListener('mousemove', this.onMove);
    document.removeEventListener('mouseleave', this.onLeave);
    document.removeEventListener('mouseenter', this.onEnter);
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    if (this.driftId !== null) cancelAnimationFrame(this.driftId);
  }
}
