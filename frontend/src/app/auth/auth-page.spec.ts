import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app.routes';

describe('Account pages', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('navigates between the account pages and displays an honest verification preview', async () => {
    const harness = await RouterTestingHarness.create('/login');
    expect(harness.routeNativeElement?.textContent).toContain('Welcome back');
    await harness.navigateByUrl('/signup');
    expect(harness.routeNativeElement?.textContent).toContain('Create your account');
    await harness.navigateByUrl('/forgot-password');
    expect(harness.routeNativeElement?.textContent).toContain('Forgot your password?');
    await harness.navigateByUrl('/reset-password?token=example');
    expect(harness.routeNativeElement?.textContent).toContain('Reset your password');
    await harness.navigateByUrl('/verify-email?token=example');
    expect(harness.routeNativeElement?.textContent).toContain('Email verification will be available');
    expect(harness.routeNativeElement?.textContent).not.toContain('verified successfully');
    TestBed.inject(HttpTestingController).verify();
  });

  it('validates matching passwords and never submits credentials', async () => {
    const harness = await RouterTestingHarness.create('/signup');
    const root = harness.routeNativeElement as HTMLElement;
    const setInput = (selector: string, value: string) => {
      const input = root.querySelector(selector) as HTMLInputElement;
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    };
    const submit = () => {
      root.querySelector('form')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      harness.detectChanges();
    };

    setInput('#email', 'person@example.test');
    setInput('#password', 'example-password');
    setInput('#confirm-password', 'different-password');
    submit();
    expect(root.textContent).toContain('Passwords must match.');
    expect(root.textContent).not.toContain('Nothing was submitted.');

    setInput('#confirm-password', 'example-password');
    submit();
    expect(root.textContent).toContain('Nothing was submitted.');
    expect((root.querySelector('#password') as HTMLInputElement).value).toBe('');
    TestBed.inject(HttpTestingController).verify();
  });

  it('rejects invalid email in recovery without claiming an email was sent', async () => {
    const harness = await RouterTestingHarness.create('/forgot-password');
    const root = harness.routeNativeElement as HTMLElement;
    const email = root.querySelector('#email') as HTMLInputElement;
    email.value = 'invalid-email';
    email.dispatchEvent(new Event('input', { bubbles: true }));
    root.querySelector('form')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    harness.detectChanges();
    expect(root.textContent).toContain('Enter a valid email address.');
    expect(root.textContent).not.toContain('email was sent');
    TestBed.inject(HttpTestingController).verify();
  });

  it('shows a 404 for an unknown route instead of redirecting to the case', async () => {
    const harness = await RouterTestingHarness.create('/does-not-exist');
    expect(harness.routeNativeElement?.textContent).toContain('Page not found');
    expect(TestBed.inject(Router).url).toBe('/does-not-exist');
    expect(harness.routeNativeElement?.querySelector('a')?.getAttribute('href')).toBe('/');
  });
});
