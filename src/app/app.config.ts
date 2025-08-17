import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), provideFirebaseApp(() => initializeApp({ projectId: "personal-tasks-notes", appId: "1:867454971360:web:2a014693a785c5b6240f85", storageBucket: "personal-tasks-notes.firebasestorage.app", apiKey: "AIzaSyABP7QZk_zghIXI_b5M0JZbIYHUu3ntdCs", authDomain: "personal-tasks-notes.firebaseapp.com", messagingSenderId: "867454971360", measurementId: "G-G6QP1RG6YW" })), provideFirestore(() => getFirestore())
  ]
};
