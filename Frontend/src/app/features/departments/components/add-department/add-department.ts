import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';

import { NgxSpinnerService } from 'ngx-spinner';
import { finalize } from 'rxjs';
import { Departments } from '../../../employees/services/departments';

@Component({
  selector: 'app-add-department',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule],
  templateUrl: './add-department.html',
  styleUrl: './add-department.scss',
})
export class AddDepartment {
  departmentForm: FormGroup;
  submitting = false;

  constructor(
    private fb: FormBuilder,
    private departmentService: Departments,
    private spinner: NgxSpinnerService,
    private dialogRef: MatDialogRef<AddDepartment>,
  ) {
    this.departmentForm = this.fb.group({
      departmentName: ['', [Validators.required, Validators.minLength(2)]],
      isActive:[true]
    });
  }

  get f() {
    return this.departmentForm.controls;
  }

  submit(): void {
    if (this.departmentForm.invalid) {
      this.departmentForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.spinner.show();

    this.departmentService
      .AddDepartment(this.departmentForm.value)
      .pipe(
        finalize(() => {
          this.submitting = false;
          this.spinner.hide();
        }),
      )
      .subscribe({
        next: () => {
          this.dialogRef.close(true);
        },
        error: (err) => {
          console.error('Error adding department:', err);
        },
      });
  }

  close(): void {
    this.dialogRef.close(false);
  }
}
