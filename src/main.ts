import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// photos not received yet show a placeholder; dropping the file in public/images is enough to replace it
const isPlaceholder = (img: HTMLImageElement) => img.src.endsWith('/placeholder.svg');
for (const type of ['error', 'load']) {
  document.addEventListener(type, ({ target }) => {
    if (!(target instanceof HTMLImageElement)) return;
    if (type === 'load') target.classList.toggle('is-missing', isPlaceholder(target));
    else if (!isPlaceholder(target)) target.src = 'placeholder.svg';
  }, true);
}

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
