import { Reveal } from '../../shared/reveal';
import { Component, inject } from '@angular/core';
import { PageHeader } from '../../shared/page-header/page-header';
import { I18n } from '../../core/i18n';
import { COMPANY } from '../../core/data';

@Component({
  selector: 'app-contact',
  imports: [Reveal, PageHeader],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  protected i18n = inject(I18n);
  protected company = COMPANY;
}
