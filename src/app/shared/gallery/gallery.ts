import { Component, ElementRef, computed, inject, input, signal, viewChild } from '@angular/core';
import { I18n } from '../../core/i18n';
import { Group, Photo } from '../../core/photos';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {
  protected i18n = inject(I18n);
  readonly photos = input.required<Photo[]>();
  readonly groups = input.required<Group[]>();
  protected active = signal('all');
  protected visible = computed(() => this.photos().filter((p) => this.active() === 'all' || p.group === this.active()));
  protected index = signal(0);
  protected current = computed(() => this.visible()[this.index()]);
  private dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected label(photo: Photo): string {
    const group = this.groups().find((g) => g.id === photo.group);
    return group ? this.i18n.pick(group.name) : '';
  }

  protected open(i: number): void {
    this.index.set(i);
    this.dialog().nativeElement.showModal();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected step(by: number): void {
    const n = this.visible().length;
    this.index.update((i) => (i + by + n) % n);
  }

  // arrows follow the reading direction
  protected key(e: KeyboardEvent): void {
    const forward = this.i18n.lang() === 'ar' ? 'ArrowLeft' : 'ArrowRight';
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') this.step(e.key === forward ? 1 : -1);
  }
}
