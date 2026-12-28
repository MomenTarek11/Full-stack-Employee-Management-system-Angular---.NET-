import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environement';

@Injectable({
  providedIn: 'root',
})
export class Employees {
  constructor(private http: HttpClient) {}
  GetListOfEmployees(payload: any) {
    return this.http.get(
      `${environment.apiUrl}/Employee/GetAllEmployees?PageNumber=${payload.pageNumber}&PageSize=${payload.pageSize}`,
    );
  }
  AddEmployee(form: any) {
    return this.http.post(`${environment.apiUrl}/Employee/AddNewEmployee`, form);
  }
  UpdateEmployee(form: any){
    return this.http.put(`${environment.apiUrl}/Employee/UpdateEmployee/${form?.id}`, form);
  }
  DeleteEmployee(id:number){
    return this.http.delete(`${environment.apiUrl}/Employee/DeleteEmployee/${id}`);
  }
}
