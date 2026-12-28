import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { Employees } from '../../services/employees';
import { NgxSpinnerService } from 'ngx-spinner';
import { finalize } from 'rxjs';
import { Departments } from '../../services/departments';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.scss',
})
export class AddEmployee implements OnInit {
  employeeForm!: FormGroup;
  submitting = false;
  departments: any[] = [];
  designations: any[] = [];

  constructor(
    private fb: FormBuilder,
    private employeeService: Employees,
    private spinner: NgxSpinnerService,
    private dialogRef: MatDialogRef<AddEmployee>,
    private toaster: ToastrService,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
    this.departments = data?.departments ?? [];
    this.designations = data?.designations ?? [];
  }
  get f() {
    return this.employeeForm.controls;
  }
  InitForm() {
    this.employeeForm = this.fb.group({
      name: ['', Validators.required],
      contactNo: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      pincode: ['', Validators.required],
      address: ['', Validators.required],
      departmentId: ['', Validators.required],
      designationId: ['', Validators.required],
      role: ['', Validators.required],
    });
  }
  ngOnInit(): void {
    if (this.data?.form == 'add') {
      this.InitForm();
    } else {
      console.log(this.data?.employee);

      this.patchForm(this.data?.employee);
    }
  }
  patchForm(employee: any) {
    this.InitForm();
    console.log(
      this.departments.find((x) => x.departmentId === employee?.department?.departmentId)
        ?.departmentId,
    );
    console.log(employee?.department?.departmentId);
    this.employeeForm.patchValue({
      name: employee?.name,
      contactNo: employee.contactNo,
      email: employee.email,
      city: employee.city,
      state: employee.state,
      pincode: employee.pincode,
      address: employee.address,
      departmentId: employee?.department?.departmentId,
      designationId: employee?.designation?.designationId,

      role: employee.role,
    });
    this.employeeForm.controls['password'].removeValidators(Validators.required);
    this.employeeForm.controls['password'].updateValueAndValidity();
  }

  submit(): void {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.spinner.show();

    const employeeData = this.employeeForm.value;
    if (this.data?.from == 'add') {
      this.employeeService
        .AddEmployee(employeeData)
        .pipe(
          finalize(() => {
            this.submitting = false;
            this.spinner.hide();
          }),
        )
        .subscribe(
          (res: any) => {
            this.dialogRef.close(res);
          },
          (err: any) => {
            this.toaster.error(err.error?.error?.message);
          },
        );
    } else {
      this.employeeService
        .UpdateEmployee({ ...employeeData, id: this.data?.employee?.id })
        .pipe(
          finalize(() => {
            this.submitting = false;
            this.spinner.hide();
          }),
        )
        .subscribe(
          (res: any) => {
            this.dialogRef.close(res);
          },
          (err: any) => {
            this.toaster.error(err.error?.error?.message);
          },
        );
    }
  }

  close(): void {
    this.dialogRef.close(false);
  }
}
