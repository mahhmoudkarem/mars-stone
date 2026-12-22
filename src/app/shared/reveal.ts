import { Directive, ElementRef, OnDestroy, afterNextRender, inject, input, numberAttribute } from '@angular/core';

/** Fades an element up the first time it scrolls into view. Value = delay in ms. */
@Directive({ selector: '[appReveal]' })
export class Reveal implements OnDestroy {
  readonly appReveal = input(0, { transform: numberAttribute });
  private el: HTMLElement = inject(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  constructor() {
    afterNextRender(() => {
      if (!('IntersectionObserver' in window)) return;
      this.el.style.transitionDelay = `${this.appReveal()}ms`;
      this.el.classList.add('reveal');
      this.observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        this.el.classList.add('reveal-in');
        // drop the classes afterwards so hover transitions work normally again
        this.el.addEventListener('transitionend', (e) => {
          if (e.target !== this.el) return;
          this.el.classList.remove('reveal', 'reveal-in');
          this.el.style.transitionDelay = '';
        });
        this.observer?.disconnect();
      }, { threshold: 0.12 });
      this.observer.observe(this.el);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
