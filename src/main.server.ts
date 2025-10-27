import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
// import { App } from './app/app';
import { AppComponent } from './app/app';

import { config } from './app/app.config.server';

const bootstrap = (context: BootstrapContext) =>
    bootstrapApplication(AppComponent, config, context);

export default bootstrap;
