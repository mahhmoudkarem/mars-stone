import { Component, inject, input } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PageHeader } from '../../shared/page-header/page-header';
import { I18n } from '../../core/i18n';
import { PRODUCTS } from '../../core/data';
import { whatsapp } from '../../core/data';

@Component({
  selector: 'app-quote',
  imports: [ReactiveFormsModule, PageHeader],
  templateUrl: './quote.html',
  styleUrl: './quote.css',
})
export class Quote {
  protected i18n = inject(I18n);
  readonly material = input<string>();
  protected products = PRODUCTS;
  protected form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    phone: ['', [Validators.required, Validators.pattern(/^\+?[0-9 ]{8,16}$/)]],
    material: [''],
    area: [''],
    notes: [''],
  });

  ngOnInit(): void {
    this.form.patchValue({ material: this.material() ?? '' });
  }

  protected invalid(name: 'name' | 'phone'): boolean {
    const c = this.form.controls[name];
    return c.touched && c.invalid;
  }

  protected send(): void {
    if (this.form.invalid) return this.form.markAllAsTouched();
    const v = this.form.getRawValue();
    const material = PRODUCTS.find((p) => p.slug === v.material)?.name.ar ?? 'غير محدد';
    const message = `طلب عرض سعر\nالاسم: ${v.name}\nالموبايل: ${v.phone}\nالخامة: ${material}\nالمقاسات: ${v.area}\nتفاصيل: ${v.notes}`;
    window.open(whatsapp(message), '_blank', 'noopener');
  }
}
