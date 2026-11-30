import { Component, OnInit, inject, signal } from '@angular/core';
import { CaseLayout } from './case-layout.model';
import { CaseLayoutService } from './case-layout.service';

@Component({
  selector: 'app-case-layout-page',
  styleUrl: './case-layout-page.scss',
  templateUrl: './case-layout-page.html',
})
export class CaseLayoutPage implements OnInit {
  private readonly caseLayoutService = inject(CaseLayoutService);

  protected readonly caseLayout = signal<CaseLayout | null>(null);
  protected readonly state = signal<'loading' | 'ready' | 'error'>('loading');

  ngOnInit(): void {
    this.caseLayoutService.getMainCase().subscribe({
      next: (layout) => {
        this.caseLayout.set(layout);
        this.state.set('ready');
      },
      error: () => this.state.set('error'),
    });
  }
}
