import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { CaseLayoutPage } from './case-layout-page';

describe('CaseLayoutPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaseLayoutPage],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  it('loads and renders the main case layout', () => {
    const fixture = TestBed.createComponent(CaseLayoutPage);
    fixture.detectChanges();

    TestBed.inject(HttpTestingController).expectOne('/api/cases/main').flush({
      rackCase: {
        id: 'case-1',
        name: 'Rita Silva - Main Case',
        widthHp: 104,
      },
      rows: [
        { id: 'row-1', rowIndex: 1, heightU: 3 },
        { id: 'row-2', rowIndex: 2, heightU: 1 },
      ],
    });
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h2')?.textContent).toContain(
      'Rita Silva - Main Case',
    );
    expect(element.querySelector('.case-size strong')?.textContent).toBe('104');
    expect(element.querySelectorAll('.rack-row')).toHaveLength(2);
    expect(element.textContent).toContain('3U');
  });

  it('shows an error when the API cannot load the case', () => {
    const fixture = TestBed.createComponent(CaseLayoutPage);
    fixture.detectChanges();

    TestBed.inject(HttpTestingController)
      .expectOne('/api/cases/main')
      .flush(
        { message: 'Unavailable' },
        { status: 503, statusText: 'Service Unavailable' },
      );
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(
      'Could not load the case layout.',
    );
  });
});
