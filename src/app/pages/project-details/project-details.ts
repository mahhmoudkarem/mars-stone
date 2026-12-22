import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '../../shared/page-header/page-header';
import { I18n } from '../../core/i18n';
import { PROJECTS } from '../../core/data';

@Component({
  selector: 'app-project-details',
  imports: [RouterLink, PageHeader],
  templateUrl: './project-details.html',
  styleUrl: './project-details.css',
})
export class ProjectDetails {
  protected i18n = inject(I18n);
  readonly slug = input.required<string>();
  protected project = computed(() => PROJECTS.find((p) => p.slug === this.slug()));
}
