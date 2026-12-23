import { Reveal } from '../../shared/reveal';
import { Component, computed, inject, signal } from '@angular/core';
import { PageHeader } from '../../shared/page-header/page-header';
import { ProjectCard } from '../../shared/project-card/project-card';
import { I18n } from '../../core/i18n';
import { PROJECTS } from '../../core/data';

@Component({
  selector: 'app-projects',
  imports: [Reveal, PageHeader, ProjectCard],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  protected i18n = inject(I18n);
  protected total = PROJECTS.length;
  protected filters = [{ id: 'all', name: { ar: 'الكل', en: 'All' } }, ...[
    { id: 'villas', name: { ar: 'فيلات', en: 'Villas' } },
    { id: 'kitchens', name: { ar: 'مطابخ وحمامات', en: 'Kitchens & Baths' } },
    { id: 'facades', name: { ar: 'واجهات', en: 'Facades' } },
    { id: 'commercial', name: { ar: 'تجاري', en: 'Commercial' } },
  ]];
  protected active = signal('all');
  protected visible = computed(() => PROJECTS.filter((x) => this.active() === 'all' || x.category === this.active()));
}
