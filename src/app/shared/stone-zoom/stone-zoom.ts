import { Component, inject, input, signal } from '@angular/core';
import { I18n } from '../../core/i18n';

@Component({
  selector: 'app-stone-zoom',
  imports: [],
  templateUrl: './stone-zoom.html',
  styleUrl: './stone-zoom.css',
})
export class StoneZoom {
  protected i18n = inject(I18n);
  readonly src = input.required<string>();
  readonly alt = input('');
  protected zoomed = signal(false);
  protected origin = signal('50% 50%');

  protected move(e: PointerEvent): void {
    const box = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const pct = (v: number) => Math.min(100, Math.max(0, v * 100));
    this.origin.set(`${pct((e.clientX - box.left) / box.width)}% ${pct((e.clientY - box.top) / box.height)}%`);
  }

  // a finger lifting also fires pointerleave: only a mouse should zoom out this way
  protected leave(e: PointerEvent): void {
    if (e.pointerType === 'mouse') this.zoomed.set(false);
  }
}
