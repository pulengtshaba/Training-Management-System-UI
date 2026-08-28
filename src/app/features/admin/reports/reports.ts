import {
  Component,
  computed,
  inject
} from '@angular/core';

import { UserService } from '../users/user';
import { CourseService } from '../courses/course';
import { StudentService } from '../students/student';

@Component({
  selector: 'app-reports',
  imports: [],
  templateUrl: './reports.html',
  styleUrl: './reports.css'
})
export class Reports {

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


  readonly adminCount =
    computed(() =>
      this.userService
        .users()
        .filter(
          user => user.role === 'Admin'
        )
        .length
    );


  readonly instructorCount =
    computed(() =>
      this.userService
        .users()
        .filter(
          user =>
            user.role === 'Instructor'
        )
        .length
    );


  readonly studentUserCount =
    computed(() =>
      this.userService
        .users()
        .filter(
          user =>
            user.role === 'Student'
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


  readonly inactiveUsers =
    computed(() =>
      this.userService
        .users()
        .filter(
          user =>
            user.status === 'Inactive'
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


  readonly draftCourses =
    computed(() =>
      this.courseService
        .courses()
        .filter(
          course =>
            course.status === 'Draft'
        )
        .length
    );


  readonly archivedCourses =
    computed(() =>
      this.courseService
        .courses()
        .filter(
          course =>
            course.status === 'Archived'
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


  readonly inactiveStudents =
    computed(() =>
      this.studentService
        .students()
        .filter(
          student =>
            student.status === 'Inactive'
        )
        .length
    );


  readonly suspendedStudents =
    computed(() =>
      this.studentService
        .students()
        .filter(
          student =>
            student.status === 'Suspended'
        )
        .length
    );


  readonly totalEnrolments =
    computed(() =>
      this.studentService
        .students()
        .reduce(
          (total, student) =>
            total +
            student.enrolledCourseIds.length,
          0
        )
    );


  readonly averageEnrolmentsPerStudent =
    computed(() => {

      const students =
        this.studentService.students();

      if (students.length === 0) {
        return 0;
      }

      const totalEnrolments =
        students.reduce(
          (total, student) =>
            total +
            student.enrolledCourseIds.length,
          0
        );

      return Number(
        (
          totalEnrolments /
          students.length
        ).toFixed(1)
      );
    });


  readonly mostPopularCourse =
    computed(() => {

      const courses =
        this.courseService.courses();

      const students =
        this.studentService.students();

      if (courses.length === 0) {
        return null;
      }

      const courseTotals =
        courses.map(course => {

          const enrolmentCount =
            students.filter(student =>
              student.enrolledCourseIds
                .includes(course.id)
            ).length;

          return {
            course,
            enrolmentCount
          };

        });

      return courseTotals.reduce(
        (highest, current) =>
          current.enrolmentCount >
          highest.enrolmentCount
            ? current
            : highest
      );

    });
}