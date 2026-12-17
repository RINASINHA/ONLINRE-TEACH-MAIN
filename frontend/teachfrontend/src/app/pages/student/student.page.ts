
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonList,
  IonTitle,
  IonToolbar
} from '@ionic/angular';
import { HttpErrorResponse } from '@angular/common/http';

import { ApiService } from '../../services/api';

@Component({
  selector: 'app-student',
  templateUrl: './student.page.html',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonContent,
    IonHeader,
    IonInput,
    IonItem,
    IonList,
    IonTitle,
    IonToolbar
  ]
})
export class StudentPage implements OnInit {

  student_id = '';
  student_name = '';

  students: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.getStudents();
  }

  addStudent() {

    const data = {
      student_id: this.student_id,
      student_name: this.student_name
    };

    this.api.addStudent(data).subscribe({
      next: (res: any) => {
        alert(res.msg || 'Student added successfully');

        this.student_id = '';
        this.student_name = '';

        this.getStudents();
      },
      error: (err: HttpErrorResponse) => {
        console.error(err);
        alert('Unable to add student');
      }
    });
  }

  getStudents() {
    this.api.getStudents().subscribe({
      next: (res: any) => {
        this.students = Array.isArray(res)
          ? res
          : res.data || [];
      },
      error: (err: HttpErrorResponse) => {
        console.error(err);
      }
    });
  }
}
