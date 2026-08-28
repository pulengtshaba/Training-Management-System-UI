import {
  Component,
  computed,
  inject,
  signal
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import {
  Course,
  CourseStatus
} from './course.model';

import {
  CourseService
} from './course';

import {

  ActivityService

} from '../dashboard/activity';

@Component({
  selector: 'app-courses',
  imports: [
    FormsModule
  ],
  templateUrl: './courses.html',
  styleUrl: './courses.css'
})
export class Courses {

  private readonly courseService =
    inject(CourseService);

  private readonly activityService =

  inject(ActivityService);

  searchTerm = signal('');

  showCourseForm = false;

  editingCourseId: number | null = null;


  readonly filteredCourses =
    computed(() => {

      const courses =
        this.courseService.courses();

      const search =
        this.searchTerm()
          .trim()
          .toLowerCase();

      if (!search) {
        return courses;
      }

      return courses.filter(course =>
        course.title
          .toLowerCase()
          .includes(search) ||

        course.code
          .toLowerCase()
          .includes(search) ||

        course.instructor
          .toLowerCase()
          .includes(search) ||

        course.category
          .toLowerCase()
          .includes(search) ||

        course.status
          .toLowerCase()
          .includes(search)
      );

    });


  courseForm = {
    title: '',
    code: '',
    instructor: '',
    category: '',
    status: 'Draft' as CourseStatus,
    students: 0
  };


  openAddCourse(): void {

    this.editingCourseId = null;

    this.resetForm();

    this.showCourseForm = true;
  }


  editCourse(course: Course): void {

    this.editingCourseId =
      course.id;

    this.courseForm = {
      title: course.title,
      code: course.code,
      instructor: course.instructor,
      category: course.category,
      status: course.status,
      students: course.students
    };

    this.showCourseForm = true;
  }


  saveCourse(): void {

    if (
      !this.courseForm.title.trim() ||
      !this.courseForm.code.trim() ||
      !this.courseForm.instructor.trim() ||
      !this.courseForm.category.trim()
    ) {
      return;
    }

    if (
      this.editingCourseId !== null
    ) {

      const updatedCourse: Course = {
        id: this.editingCourseId,
        title: this.courseForm.title,
        code: this.courseForm.code,
        instructor:
          this.courseForm.instructor,
        category:
          this.courseForm.category,
        status:
          this.courseForm.status,
        students:
          this.courseForm.students
      };

      this.courseService.updateCourse(
        updatedCourse
      );

    } else {

      this.courseService.addCourse({
        title: this.courseForm.title,
        code: this.courseForm.code,
        instructor:
          this.courseForm.instructor,
        category:
          this.courseForm.category,
        status:
          this.courseForm.status,
        students:
          this.courseForm.students
      });

      this.activityService.addActivity(
  'Course',
  'Course created',
  `${this.courseForm.title} was created.`
);
    }

    this.closeForm();
  }


  deleteCourse(
    course: Course
  ): void {

    const confirmed =
      window.confirm(
        `Delete ${course.title}?`
      );

    if (!confirmed) {
      return;
    }

    this.courseService.deleteCourse(
      course.id
    );
  }


  closeForm(): void {

    this.showCourseForm = false;

    this.editingCourseId = null;

    this.resetForm();
  }


  private resetForm(): void {

    this.courseForm = {
      title: '',
      code: '',
      instructor: '',
      category: '',
      status: 'Draft',
      students: 0
    };
  }

}