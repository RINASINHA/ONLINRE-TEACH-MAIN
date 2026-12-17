import { CommonModule } from '@angular/common';
import type { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import type { OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonList,
  IonText,
} from '@ionic/angular';

import type { Course } from '../../services/course';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-course',
  templateUrl: './course.page.html',
  styleUrls: ['./course.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonList,
    IonText,
  ],
})
export class CoursePage implements OnInit {
  private readonly courseService = inject(CourseService);

  c_id: string | number = '';
  c_name = '';

  courses: Course[] = [];
  message = '';
  messageType: 'success' | 'error' | '' = '';

  ngOnInit(): void {
    this.getCourses();
  }

  addCourse(): void {
    const courseIdText = String(this.c_id).trim();
    const courseId = Number(courseIdText);
    const courseName = String(this.c_name).trim();

    if (
      !courseIdText ||
      !/^\d+$/.test(courseIdText) ||
      !Number.isSafeInteger(courseId) ||
      courseId <= 0 ||
      !courseName
    ) {
      this.message = 'Please enter a valid Course ID and Course Name.';
      this.messageType = 'error';
      return;
    }

    const course: Course = {
      c_id: courseId,
      c_name: courseName,
    };

    this.courseService.addCourse(course).subscribe({
      next: (res) => {
        if (res.ok === false) {
          this.message = res.msg || 'Unable to add course.';
          this.messageType = 'error';
          return;
        }

        this.message = res.msg || 'Course added successfully!';
        this.messageType = 'success';

        this.c_id = '';
        this.c_name = '';

        this.getCourses();
      },
      error: (err: HttpErrorResponse) => {
        console.error('Add course error:', err);
        this.message = typeof err.error?.msg === 'string' ? err.error.msg : 'Error while saving course.';
        this.messageType = 'error';
      },
    });
  }

  getCourses(): void {
    this.courseService.getAllCourses().subscribe({
      next: (res) => {
        this.courses = res;
      },
      error: (err: HttpErrorResponse) => {
        console.error('Get courses error:', err);
        this.message = 'Unable to load courses. Check backend connection.';
        this.messageType = 'error';
      },
    });
  }
}
