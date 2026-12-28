import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { NgxSpinnerService } from 'ngx-spinner';
import { finalize } from 'rxjs';

import { Designation } from '../../services/designation';

@Component({
  selector: 'app-add-designation',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule],
  templateUrl: './add-designation.html',
  styleUrl: './add-designation.scss',
})
export class AddDesignation {
  designationForm: FormGroup;
  departments: any[] = [];
  submitted = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private designationService: Designation,
    private spinner: NgxSpinnerService,
    private dialogRef: MatDialogRef<AddDesignation>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
    this.departments = data?.departments ?? [];

    this.designationForm = this.fb.group({
      designationName: [
        '',
        [Validators.required, Validators.minLength(2), Validators.maxLength(100)],
      ],

      depratmentId: [null, Validators.required],
    });
  }

  get f() {
    return this.designationForm.controls;
  }

  close(): void {
    this.dialogRef.close(false);
  }

  submit(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.designationForm.invalid) {
      this.designationForm.markAllAsTouched();
      return;
    }

    const request = this.designationForm.value;

    this.spinner.show();

    this.designationService
      .AddDesignation(request)
      .pipe(finalize(() => this.spinner.hide()))
      .subscribe({
        next: () => {
          this.dialogRef.close(true);
        },
        error: (err: any) => {
          console.error(err);
          this.errorMessage = err?.error?.message || 'Something went wrong. Please try again.';
        },
      });
  }
}
