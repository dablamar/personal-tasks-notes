import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';

export const appConfig: ApplicationConfig = {
  providers: [
    importProvidersFrom(
      MatToolbarModule,
      MatIconModule,
      MatButtonModule,
      MatSnackBarModule,
      MatSidenavModule,
      MatListModule
    )
  ]
};
