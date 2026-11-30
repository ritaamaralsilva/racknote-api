import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AddModulePage } from './add-module-page';

describe('AddModulePage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddModulePage],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();
  });

  it('submits only the normalized manufacturer and model for review', () => {
    const fixture = TestBed.createComponent(AddModulePage);
    fixture.detectChanges();
    for (const [control, value] of [['brand', ' Make Noise '], ['name', ' Maths ']]) {
      const input = fixture.nativeElement.querySelector(`[formControlName="${control}"]`) as HTMLInputElement;
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    (fixture.nativeElement.querySelector('button[type="submit"]') as HTMLButtonElement).click();

    const request = TestBed.inject(HttpTestingController).expectOne('/api/module-review-requests');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ brand: 'Make Noise', name: 'Maths' });
    request.flush({ id: '1', brand: 'Make Noise', name: 'Maths', status: 'PENDING', createdAt: '2026-11-30T00:00:00Z' });
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Make Noise Maths was submitted for review.');
  });

  it('does not send blank or whitespace-only fields', () => {
    const fixture = TestBed.createComponent(AddModulePage);
    fixture.detectChanges();
    const brand = fixture.nativeElement.querySelector('[formControlName="brand"]') as HTMLInputElement;
    brand.value = '   ';
    brand.dispatchEvent(new Event('input', { bubbles: true }));
    (fixture.nativeElement.querySelector('button[type="submit"]') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Enter both the manufacturer and model name.');
    TestBed.inject(HttpTestingController).expectNone('/api/module-review-requests');
  });

  it('reports an existing request without claiming success', () => {
    const fixture = TestBed.createComponent(AddModulePage);
    fixture.detectChanges();
    for (const [control, value] of [['brand', 'Make Noise'], ['name', 'Maths']]) {
      const input = fixture.nativeElement.querySelector(`[formControlName="${control}"]`) as HTMLInputElement;
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    (fixture.nativeElement.querySelector('button[type="submit"]') as HTMLButtonElement).click();
    TestBed.inject(HttpTestingController).expectOne('/api/module-review-requests')
      .flush({}, { status: 409, statusText: 'Conflict' });
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('already in the catalog or pending review');
    expect(fixture.nativeElement.textContent).not.toContain('was submitted for review');
  });
});
