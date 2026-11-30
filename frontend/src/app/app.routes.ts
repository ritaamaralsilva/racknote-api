import { Routes } from '@angular/router';
import { CaseLayoutPage } from './cases/case-layout-page';
import { AddModulePage } from './modules/add-module-page';

export const routes: Routes = [
  { path: '', component: CaseLayoutPage, title: 'My case — Racknote' },
  { path: 'modules/new', component: AddModulePage, title: 'Request a module — Racknote' },
  { path: '**', redirectTo: '' },
];
