import {
  Component,
  computed,
  inject
} from '@angular/core';

import { Router } from '@angular/router';

import { UserService } from '../users/user';
import { CourseService } from '../courses/course';
import { StudentService } from '../students/student';

import { ActivityService } from './activity';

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

  private readonly activityService =
    inject(ActivityService);

  private readonly router =
    inject(Router);


  readonly activities =
    this.activityService.activities;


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


  goToUsers(): void {

    this.router.navigate([
      '/admin/users'
    ]);

  }


  goToCourses(): void {

    this.router.navigate([
      '/admin/courses'
    ]);

  }


  goToStudents(): void {

    this.router.navigate([
      '/admin/students'
    ]);

  }


  goToReports(): void {

    this.router.navigate([
      '/admin/reports'
    ]);

  }


  getActivityIcon(
    type: string
  ): string {

    switch (type) {

      case 'Student':
        return '🎓';

      case 'Course':
        return '📚';

      case 'User':
        return '👤';

      default:
        return '✓';

    }

  }


  getRelativeTime(
    date: Date
  ): string {

    const now =
      new Date().getTime();

    const created =
      new Date(date).getTime();

    const difference =
      now - created;


    const minutes =
      Math.floor(
        difference / 60000
      );


    if (minutes < 1) {
      return 'Just now';
    }


    if (minutes < 60) {
      return `${minutes} minute(s) ago`;
    }


    const hours =
      Math.floor(
        minutes / 60
      );


    if (hours < 24) {
      return `${hours} hour(s) ago`;
    }


    const days =
      Math.floor(
        hours / 24
      );


    return `${days} day(s) ago`;

  }

}