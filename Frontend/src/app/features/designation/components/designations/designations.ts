import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { NgxSpinnerService } from 'ngx-spinner';
import { Designation } from '../../services/designation';
import { finalize } from 'rxjs';
import { AddDesignation } from '../add-designation/add-designation';
import { Departments } from '../../../employees/services/departments';

@Component({
  selector: 'app-designations',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule],
  templateUrl: './designations.html',
  styleUrl: './designations.scss',
})
export class Designations implements OnInit {
  private designationService = inject(Designation);
  private departmentService = inject(Departments);
  private spinner = inject(NgxSpinnerService);
  private cdr = inject(ChangeDetectorRef);
  private dialog = inject(MatDialog);

  designations: any[] = [];
  filteredDesignations: any[] = [];
  departments: any[] = [];
  searchTerm = '';
  loading = true;

  ngOnInit(): void {
    this.GetListOfDesignations();
    this.GetListOfDepartments();
  }
  GetListOfDepartments() {
    this.departmentService.GetListOfDepartments().subscribe((res: any) => {
      this.departments = res;
    });
  }
  GetListOfDesignations(): void {
    this.loading = true;
    this.spinner.show();
    this.designationService
      .GetListOfDesignations()
      .pipe(finalize(() => this.spinner.hide()))
      .subscribe({
        next: (res: any) => {
          this.designations = res || [];
          this.loading = false;
          this.spinner.hide();
          this.cdr.detectChanges();
        },
        error: (err: any) => {
          console.error(err);
          this.loading = false;
          this.spinner.hide();
          this.cdr.detectChanges();
        },
      });
  }



  addDesignation(): void {
    const dialogRef = this.dialog.open(AddDesignation, {
      width: '550px',
      maxWidth: '95vw',
      maxHeight: '90vh',
      disableClose: true,
      autoFocus: false,
      data: {
        departments: this.departments,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.GetListOfDesignations();
      }
    });
  }

  editDesignation(designation: any): void {
    // افتح AddDesignation dialog مع بيانات التعديل
  }

  deleteDesignation(id: number): void {
    // if (!confirm('Are you sure you want to delete this designation?')) {
    //   return;
    // }
    // this.spinner.show();
    // this.designationService.DeleteDesignation(id).subscribe({
    //   next: () => {
    //     this.spinner.hide();
    //     this.GetListOfDesignations();
    //   },
    //   error: (err: any) => {
    //     console.error(err);
    //     this.spinner.hide();
    //   },
    // });
  }
}
