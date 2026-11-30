import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ModuleService } from './module.service';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-add-module-page',
  styleUrl: './add-module-page.scss',
  templateUrl: './add-module-page.html',
})
export class AddModulePage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly moduleService = inject(ModuleService);

  protected readonly saving = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly successMessage = signal<string | null>(null);
  protected readonly form = this.formBuilder.nonNullable.group({
    brand: ['', [Validators.required, Validators.maxLength(120)]],
    name: ['', [Validators.required, Validators.maxLength(160)]],
  });

  submit(): void {
    if (this.saving()) return;
    this.errorMessage.set(null);
    this.successMessage.set(null);
    const values = this.form.getRawValue();
    const brand = values.brand.trim();
    const name = values.name.trim();

    if (this.form.invalid || !brand || !name) {
      this.form.markAllAsTouched();
      this.errorMessage.set('Enter both the manufacturer and model name.');
      return;
    }

    this.saving.set(true);
    this.moduleService.requestReview({ brand, name }).subscribe({
      next: (request) => {
        this.successMessage.set(`${request.brand} ${request.name} was submitted for review.`);
        this.form.reset();
        this.saving.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage.set(
          error.status === 409
            ? 'This module is already in the catalog or pending review.'
            : error.status === 404
              ? 'Review requests are unavailable. Enable the local-review profile.'
              : 'Could not submit the request. Please try again.',
        );
        this.saving.set(false);
      },
    });
  }
}
