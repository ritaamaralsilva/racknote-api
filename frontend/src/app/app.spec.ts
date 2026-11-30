import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('provides navigation to the case and module form', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const links = fixture.nativeElement.querySelectorAll('nav a');
    expect(links).toHaveLength(3);
    expect(links[1].textContent).toContain('Add new module');
    expect(links[2].textContent).toContain('Sign in');
  });
});
