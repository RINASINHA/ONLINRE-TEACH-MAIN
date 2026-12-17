import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  addStudent(data: any) {
    return this.http.post(`${this.baseUrl}/students/add`, data);
  }

  getStudents() {
    return this.http.get(`${this.baseUrl}/students/getall`);
  }

  addCourse(data: any) {
    return this.http.post(`${this.baseUrl}/course/add`, data);
  }

  getCourses() {
    return this.http.get(`${this.baseUrl}/course/getall`);
  }
}
