import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { NgxSpinnerService } from 'ngx-spinner';
import { finalize } from 'rxjs';

import { Employees } from '../../services/employees';
import { AddEmployee } from '../add-employee/add-employee';
import { Departments } from '../../services/departments';
import { Designation } from '../../../designation/services/designation';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, MatDialogModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.scss',
})
export class EmployeeList implements OnInit {
  employees: any[] = [];
  pageSize = 20;
  pageNumber = 1;
  totalRecords = 0;
  totalPages = 0;
  loading = true;
  departments: any[] = [];
  designations: any[] = [];
  constructor(
    private employeeService: Employees,
    private spinner: NgxSpinnerService,
    private dialog: MatDialog,
    private departmentService: Departments,
    private cdr: ChangeDetectorRef,
    private designationService: Designation,
    private toaster: ToastrService,
  ) {}

  ngOnInit(): void {
    this.GetListOfEmployees();
    this.GetListOfDepartments();
    this.GetListOfDesignations();
  }
  GetListOfDepartments() {
    this.departmentService.GetListOfDepartments().subscribe((res: any) => {
      this.departments = res;
    });
  }
  GetListOfDesignations() {
    this.spinner.show();
    this.designationService
      .GetListOfDesignations()
      .pipe(finalize(() => this.spinner.hide()))
      .subscribe((res: any) => {
        this.designations = res;
      });
  }

  addEmployee(): void {
    const dialogRef = this.dialog.open(AddEmployee, {
      width: '750px',
      maxWidth: '95vw',
      maxHeight: '90vh',
      disableClose: true,
      autoFocus: false,
      panelClass: 'employee-dialog',
      data: {
        from: 'add',
        departments: this.departments,
        designations: this.designations,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.toaster.success(result);
        this.GetListOfEmployees(this.pageNumber, this.pageSize);
      }
    });
  }
  deleteEmployee(id: number) {
    this.spinner.show();
    this.employeeService
      .DeleteEmployee(id)
      .pipe(
        finalize(() => {
          this.spinner.hide();
          this.GetListOfEmployees();
        }),
      )
      .subscribe(
        (res: any) => {
          this.toaster.success(res?.message);
        },
        (err: any) => {
          this.toaster.error(err);
        },
      );
  }
  updateEmployee(employee: any) {
    const dialogRef = this.dialog.open(AddEmployee, {
      width: '750px',
      maxWidth: '95vw',
      maxHeight: '90vh',
      disableClose: true,
      autoFocus: false,
      panelClass: 'employee-dialog',
      data: {
        from: 'update',
        departments: this.departments,
        designations: this.designations,
        employee,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.toaster.success(result);
        this.GetListOfEmployees(this.pageNumber, this.pageSize);
      }
    });
  }
  GetListOfEmployees(pageNumber = 1, pageSize = 20): void {
    this.loading = true;
    this.spinner.show();

    this.employeeService
      .GetListOfEmployees({ pageNumber, pageSize })
      .pipe(
        finalize(() => {
          this.loading = false;
          this.spinner.hide();
          this.cdr.detectChanges();
        }),
      )
      .subscribe({
        next: (res: any) => {
          this.employees = res?.data ?? [];
          this.pageSize = res?.pageSize ?? 20;
          this.pageNumber = res?.pageNo ?? 1;
          this.totalRecords = res?.total ?? 0;
          this.totalPages = res?.totalPages ?? 0;
        },
        error: (err) => {
          console.error(err.error);
        },
      });
  }
}
