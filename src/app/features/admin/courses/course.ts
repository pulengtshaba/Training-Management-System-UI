import { Injectable, signal } from '@angular/core';

import { Course } from './course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  private readonly coursesState = signal<Course[]>([
    {
      id: 1,
      title: 'Introduction to Angular',
      code: 'ANG-101',
      instructor: 'Sarah Johnson',
      category: 'Web Development',
      status: 'Published',
      students: 84
    },
    {
      id: 2,
      title: 'ASP.NET Core Fundamentals',
      code: 'NET-201',
      instructor: 'David Wilson',
      category: 'Backend Development',
      status: 'Published',
      students: 71
    },
    {
      id: 3,
      title: 'Database Design',
      code: 'DB-110',
      instructor: 'Emily Davis',
      category: 'Databases',
      status: 'Draft',
      students: 0
    },
    {
      id: 4,
      title: 'Software Testing Basics',
      code: 'TST-101',
      instructor: 'Michael Brown',
      category: 'Software Engineering',
      status: 'Archived',
      students: 42
    }
  ]);

  readonly courses =
    this.coursesState.asReadonly();


  addCourse(
    course: Omit<Course, 'id'>
  ): void {

    const newCourse: Course = {
      id: this.getNextId(),
      ...course
    };

    this.coursesState.update(
      courses => [
        ...courses,
        newCourse
      ]
    );
  }


  updateCourse(
    updatedCourse: Course
  ): void {

    this.coursesState.update(
      courses =>
        courses.map(course =>
          course.id === updatedCourse.id
            ? updatedCourse
            : course
        )
    );
  }


  deleteCourse(id: number): void {

    this.coursesState.update(
      courses =>
        courses.filter(
          course =>
            course.id !== id
        )
    );
  }


  private getNextId(): number {

    const courses =
      this.coursesState();

    if (courses.length === 0) {
      return 1;
    }

    return Math.max(
      ...courses.map(
        course => course.id
      )
    ) + 1;
  }

}