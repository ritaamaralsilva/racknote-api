import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-not-found-page',
  styleUrl: './auth-page.scss',
  template: `
    <section class="auth-workspace" aria-labelledby="not-found-title">
      <div class="auth-card">
        <p class="eyebrow">ERROR 404</p>
        <h1 id="not-found-title">Page not found</h1>
        <p class="intro">This page does not exist or may have moved.</p>
        <a class="button-link" routerLink="/">Back to my case</a>
      </div>
    </section>
  `,
})
export class NotFoundPage {}
