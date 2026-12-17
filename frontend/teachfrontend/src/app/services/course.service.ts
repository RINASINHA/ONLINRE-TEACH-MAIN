import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Observable } from 'rxjs';
import { map } from 'rxjs';

import { environment } from '../../environments/environment';

import type { Course } from './course';

export interface CourseApiResponse {
  ok?: boolean;
  msg?: string;
  data?: Course[];
  courses?: Course[];
}

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  private readonly apiUrl = `${environment.apiUrl}/course`;
  private readonly http = inject(HttpClient);

  addCourse(course: Course): Observable<CourseApiResponse> {
    return this.http.post<CourseApiResponse>(`${this.apiUrl}/add`, course);
  }

  getAllCourses(): Observable<Course[]> {
    return this.http
      .get<Course[] | CourseApiResponse>(`${this.apiUrl}/getall`)
      .pipe(
        map((res) =>
          Array.isArray(res)
            ? res
            : (res.data ?? res.courses ?? [])
        ),
      );
  }
}
