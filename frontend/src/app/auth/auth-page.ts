import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';

type AuthPageMode = 'login' | 'signup' | 'forgot-password' | 'reset-password' | 'verify-email';

function readMode(value: unknown): AuthPageMode {
  if (
    value === 'login' ||
    value === 'signup' ||
    value === 'forgot-password' ||
    value === 'reset-password' ||
    value === 'verify-email'
  ) {
    return value;
  }
  throw new Error('Invalid authentication page configuration.');
}

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-auth-page',
  templateUrl: './auth-page.html',
  styleUrl: './auth-page.scss',
})
export class AuthPage {
  private readonly route = inject(ActivatedRoute);
  private readonly formBuilder = inject(FormBuilder);
  protected readonly mode = readMode(this.route.snapshot.data['mode']);
  protected readonly submitted = signal(false);
  protected readonly unavailable = signal(false);

  protected readonly hasEmail = this.mode === 'login' || this.mode === 'signup' || this.mode === 'forgot-password';
  protected readonly hasPassword = this.mode === 'login' || this.mode === 'signup' || this.mode === 'reset-password';
  protected readonly hasConfirmation = this.mode === 'signup' || this.mode === 'reset-password';

  protected readonly form = this.formBuilder.nonNullable.group({
    email: ['', this.hasEmail ? [Validators.required, Validators.email] : []],
    password: ['', this.hasPassword
      ? [Validators.required, ...(this.hasConfirmation ? [Validators.minLength(8)] : [])]
      : []],
    confirmPassword: ['', this.hasConfirmation ? [Validators.required] : []],
  });

  protected get passwordsMismatch(): boolean {
    return this.hasConfirmation
      && this.form.controls.password.value !== this.form.controls.confirmPassword.value;
  }

  protected submit(): void {
    this.submitted.set(true);
    this.unavailable.set(false);
    this.form.markAllAsTouched();
    if (this.form.invalid || this.passwordsMismatch) return;

    this.form.controls.password.reset();
    this.form.controls.confirmPassword.reset();
    this.submitted.set(false);
    this.unavailable.set(true);
  }
}
