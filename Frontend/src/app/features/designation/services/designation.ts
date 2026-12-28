import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environement';

@Injectable({
  providedIn: 'root',
})
export class Designation {
  constructor(private http: HttpClient) {}
  GetListOfDesignations() {
    return this.http.get(`${environment.apiUrl}/Designation/GetAllDesignations`);
  }
  AddDesignation(form: any) {
    return this.http.post(`${environment.apiUrl}/Designation/AddNewDesignation`, form);
  }
}
