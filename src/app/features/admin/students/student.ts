import { Injectable, signal } from '@angular/core';

import { Student } from './student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private readonly studentsState =
    signal<Student[]>([
      {
        id: 1,
        studentNumber: 'STU-1001',
        firstName: 'Daniel',
        lastName: 'Mokoena',
        email: 'daniel@example.com',
        status: 'Active',
        enrolledCourseIds: [1, 2]
      },
      {
        id: 2,
        studentNumber: 'STU-1002',
        firstName: 'Priya',
        lastName: 'Naidoo',
        email: 'priya@example.com',
        status: 'Active',
        enrolledCourseIds: [1]
      },
      {
        id: 3,
        studentNumber: 'STU-1003',
        firstName: 'Michael',
        lastName: 'Brown',
        email: 'michael@example.com',
        status: 'Inactive',
        enrolledCourseIds: [3]
      }
    ]);

  readonly students =
    this.studentsState.asReadonly();


  addStudent(
    student: Omit<Student, 'id'>
  ): void {

    const newStudent: Student = {
      id: this.getNextId(),
      ...student
    };

    this.studentsState.update(
      students => [
        ...students,
        newStudent
      ]
    );
  }


  updateStudent(
    updatedStudent: Student
  ): void {

    this.studentsState.update(
      students =>
        students.map(student =>
          student.id === updatedStudent.id
            ? updatedStudent
            : student
        )
    );
  }


  deleteStudent(id: number): void {

    this.studentsState.update(
      students =>
        students.filter(
          student => student.id !== id
        )
    );
  }


  private getNextId(): number {

    const students =
      this.studentsState();

    if (students.length === 0) {
      return 1;
    }

    return Math.max(
      ...students.map(
        student => student.id
      )
    ) + 1;
  }
}