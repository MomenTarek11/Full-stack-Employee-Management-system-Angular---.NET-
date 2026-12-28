import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { NgxSpinnerService } from 'ngx-spinner';
import { finalize } from 'rxjs';

import { AddDepartment } from '../add-department/add-department';
import { Departments } from '../../../employees/services/departments';

@Component({
  selector: 'app-departement-list',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule],
  templateUrl: './departement-list.html',
  styleUrl: './departement-list.scss',
})
export class DepartementList implements OnInit {
  departments: any[] = [];
  filteredDepartments: any[] = [];

  searchTerm = '';
  loading = true;

  constructor(
    private departmentService: Departments,
    private spinner: NgxSpinnerService,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.GetListOfDepartments();
  }

  GetListOfDepartments(): void {
    this.loading = true;
    this.spinner.show();

    this.departmentService
      .GetListOfDepartments()
      .pipe(
        finalize(() => {
          this.loading = false;
          this.spinner.hide();
          this.cdr.detectChanges();
        }),
      )
      .subscribe({
        next: (res: any) => {
          this.departments = res ?? [];
          this.filterDepartments();
        },
        error: (err) => {
          console.error('Error loading departments:', err);
          this.departments = [];
          this.filteredDepartments = [];
        },
      });
  }

  addDepartment(): void {
    const dialogRef = this.dialog.open(AddDepartment, {
      width: '550px',
      maxWidth: '95vw',
      maxHeight: '90vh',
      disableClose: true,
      autoFocus: false,
      panelClass: 'employee-dialog',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === true) {
        this.GetListOfDepartments();
      }
    });
  }

  filterDepartments(): void {
    const search = this.searchTerm.trim().toLowerCase();

    this.filteredDepartments = this.departments.filter((dept) =>
      dept.departmentName?.toLowerCase().includes(search),
    );
  }

  editDepartment(department: any): void {
    // You can open an EditDepartment dialog here.
    console.log('Edit department:', department);
  }

  deleteDepartment(id: number): void {
    if (!confirm('Are you sure you want to delete this department?')) {
      return;
    }

    this.spinner.show();

    this.departmentService
      .DeleteDepartment(id)
      .pipe(
        finalize(() => {
          this.spinner.hide();
        }),
      )
      .subscribe({
        next: () => {
          this.GetListOfDepartments();
        },
        error: (err) => {
          console.error('Error deleting department:', err);
        },
      });
  }
}
