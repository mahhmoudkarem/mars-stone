import { Component, inject } from '@angular/core';
import { PageHeader } from '../../shared/page-header/page-header';
import { Gallery } from '../../shared/gallery/gallery';
import { I18n } from '../../core/i18n';
import { PROJECT_GROUPS, PROJECT_PHOTOS } from '../../core/photos';

@Component({
  selector: 'app-projects',
  imports: [PageHeader, Gallery],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  protected i18n = inject(I18n);
  protected photos = PROJECT_PHOTOS;
  protected groups = PROJECT_GROUPS;
}
