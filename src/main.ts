import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // Apuntamos a app.ts directamente

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));