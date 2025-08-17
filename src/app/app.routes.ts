import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    title: 'Inicio'
  },
  {
    path: 'notas',
    loadComponent: () => import('./pages/notes/notes.component').then(m => m.NotesComponent),
    title: 'Notas'
  },
  {
    path: 'tareas',
    loadComponent: () => import('./pages/tasks/tasks.component').then(m => m.TasksComponent),
    title: 'Tareas'
  },
  {
    path: 'tags',
    loadComponent: () => import('./pages/tags/tags.component').then(m => m.TagsComponent),
    title: 'Tags'
  },
  { path: '**', redirectTo: '' }
];
