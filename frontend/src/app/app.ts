import { Component, OnInit, inject, signal } from '@angular/core';
import { CaseLayout } from './cases/case-layout.model';
import { CaseLayoutService } from './cases/case-layout.service';

@Component({
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements OnInit {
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
