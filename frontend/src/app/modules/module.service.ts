import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateModuleReviewRequest, ModuleReviewRequest } from './module.model';

@Injectable({ providedIn: 'root' })
export class ModuleService {
  private readonly http = inject(HttpClient);

  requestReview(module: CreateModuleReviewRequest): Observable<ModuleReviewRequest> {
    return this.http.post<ModuleReviewRequest>('/api/module-review-requests', module);
  }
}
