import {
  Component,
  computed,
  inject
} from '@angular/core';

import { UserService } from '../users/user';
import { CourseService } from '../courses/course';
import { StudentService } from '../students/student';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  private readonly userService =
    inject(UserService);

  private readonly courseService =
    inject(CourseService);

  private readonly studentService =
    inject(StudentService);


  readonly totalUsers =
    computed(() =>
      this.userService.users().length
    );


  readonly totalCourses =
    computed(() =>
      this.courseService.courses().length
    );


  readonly totalStudents =
    computed(() =>
      this.studentService.students().length
    );


  readonly totalInstructors =
    computed(() =>
      this.userService
        .users()
        .filter(
          user =>
            user.role === 'Instructor'
        )
        .length
    );


  readonly activeStudents =
    computed(() =>
      this.studentService
        .students()
        .filter(
          student =>
            student.status === 'Active'
        )
        .length
    );


  readonly publishedCourses =
    computed(() =>
      this.courseService
        .courses()
        .filter(
          course =>
            course.status === 'Published'
        )
        .length
    );


  readonly activeUsers =
    computed(() =>
      this.userService
        .users()
        .filter(
          user =>
            user.status === 'Active'
        )
        .length
    );
}