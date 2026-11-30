import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CaseLayout } from './case-layout.model';

@Injectable({ providedIn: 'root' })
export class CaseLayoutService {
  private readonly http = inject(HttpClient);

  getMainCase(): Observable<CaseLayout> {
    return this.http.get<CaseLayout>('/api/cases/main');
  }
}
