import { Routes } from '@angular/router';
import { CaseLayoutPage } from './cases/case-layout-page';
import { AddModulePage } from './modules/add-module-page';
import { AuthPage } from './auth/auth-page';
import { NotFoundPage } from './auth/not-found-page';

export const routes: Routes = [
  { path: '', component: CaseLayoutPage, title: 'My case — Racknote' },
  { path: 'modules/new', component: AddModulePage, title: 'Request a module — Racknote' },
  { path: 'login', component: AuthPage, data: { mode: 'login' }, title: 'Sign in — Racknote' },
  { path: 'signup', component: AuthPage, data: { mode: 'signup' }, title: 'Create account — Racknote' },
  { path: 'forgot-password', component: AuthPage, data: { mode: 'forgot-password' }, title: 'Forgot password — Racknote' },
  { path: 'reset-password', component: AuthPage, data: { mode: 'reset-password' }, title: 'Reset password — Racknote' },
  { path: 'verify-email', component: AuthPage, data: { mode: 'verify-email' }, title: 'Verify email — Racknote' },
  { path: '**', component: NotFoundPage, title: 'Page not found — Racknote' },
];
