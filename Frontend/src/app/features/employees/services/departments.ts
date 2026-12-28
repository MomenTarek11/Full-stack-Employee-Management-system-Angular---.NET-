import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environement';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Departments {
  private baseUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  GetListOfDepartments(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/Department/GetAllDepartment`);
  }

  AddDepartment(data: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/Department/AddNewDepartment`, data);
  }

  DeleteDepartment(id: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/DeleteDepartment/${id}`);
  }
}
