import {
  Component,
  computed,
  inject,
  signal
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import {
  Student,
  StudentStatus
} from './student.model';

import { StudentService } from './student';

import { CourseService } from '../courses/course';

import {

  ActivityService

} from '../dashboard/activity';

@Component({
  selector: 'app-students',
  imports: [
    FormsModule
  ],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students {

  private readonly studentService =
    inject(StudentService);

  private readonly activityService =

  inject(ActivityService);

  private readonly courseService =
    inject(CourseService);

  searchTerm = signal('');

  showStudentForm = false;

  editingStudentId: number | null = null;

  readonly courses =
    this.courseService.courses;


  readonly filteredStudents =
    computed(() => {

      const search =
        this.searchTerm()
          .trim()
          .toLowerCase();

      const students =
        this.studentService.students();

      if (!search) {
        return students;
      }

      return students.filter(student => {

        const fullName =
          `${student.firstName} ${student.lastName}`
            .toLowerCase();

        return (
          fullName.includes(search) ||
          student.email
            .toLowerCase()
            .includes(search) ||
          student.studentNumber
            .toLowerCase()
            .includes(search) ||
          student.status
            .toLowerCase()
            .includes(search)
        );

      });

    });


  studentForm = {
    studentNumber: '',
    firstName: '',
    lastName: '',
    email: '',
    status: 'Active' as StudentStatus,
    enrolledCourseIds: [] as number[]
  };


  openAddStudent(): void {

    this.editingStudentId = null;

    this.resetForm();

    this.showStudentForm = true;
  }


  editStudent(student: Student): void {

    this.editingStudentId =
      student.id;

    this.studentForm = {
      studentNumber:
        student.studentNumber,
      firstName:
        student.firstName,
      lastName:
        student.lastName,
      email:
        student.email,
      status:
        student.status,
      enrolledCourseIds:
        [...student.enrolledCourseIds]
    };

    this.showStudentForm = true;
  }


  saveStudent(): void {

    if (
      !this.studentForm.studentNumber.trim() ||
      !this.studentForm.firstName.trim() ||
      !this.studentForm.lastName.trim() ||
      !this.studentForm.email.trim()
    ) {
      return;
    }

    if (
      this.editingStudentId !== null
    ) {

      const updatedStudent: Student = {
        id: this.editingStudentId,
        studentNumber:
          this.studentForm.studentNumber,
        firstName:
          this.studentForm.firstName,
        lastName:
          this.studentForm.lastName,
        email:
          this.studentForm.email,
        status:
          this.studentForm.status,
        enrolledCourseIds:
          [...this.studentForm.enrolledCourseIds]
      };

      this.studentService.updateStudent(
        updatedStudent
      );

    } else {

      this.studentService.addStudent({
        studentNumber:
          this.studentForm.studentNumber,
        firstName:
          this.studentForm.firstName,
        lastName:
          this.studentForm.lastName,
        email:
          this.studentForm.email,
        status:
          this.studentForm.status,
        enrolledCourseIds:
          [...this.studentForm.enrolledCourseIds]
      });

      this.activityService.addActivity(
  'Student',
  'Student registered',
  `${this.studentForm.firstName} ${this.studentForm.lastName} was registered.`
);

    }

    this.closeForm();
  }


  deleteStudent(
    student: Student
  ): void {

    const confirmed =
      window.confirm(
        `Delete ${student.firstName} ${student.lastName}?`
      );

    if (!confirmed) {
      return;
    }

    this.studentService.deleteStudent(
      student.id
    );
  }


  toggleCourse(
    courseId: number
  ): void {

    const selected =
      this.studentForm
        .enrolledCourseIds;

    if (selected.includes(courseId)) {

      this.studentForm.enrolledCourseIds =
        selected.filter(
          id => id !== courseId
        );

    } else {

      this.studentForm.enrolledCourseIds = [
        ...selected,
        courseId
      ];

    }
  }


  isCourseSelected(
    courseId: number
  ): boolean {

    return this.studentForm
      .enrolledCourseIds
      .includes(courseId);
  }


  getCourseTitles(
    student: Student
  ): string {

    const selectedCourses =
      this.courses()
        .filter(course =>
          student.enrolledCourseIds
            .includes(course.id)
        )
        .map(course => course.title);

    if (
      selectedCourses.length === 0
    ) {
      return 'No courses';
    }

    return selectedCourses.join(', ');
  }


  closeForm(): void {

    this.showStudentForm = false;

    this.editingStudentId = null;

    this.resetForm();
  }


  private resetForm(): void {

    this.studentForm = {
      studentNumber: '',
      firstName: '',
      lastName: '',
      email: '',
      status: 'Active',
      enrolledCourseIds: []
    };
  }
}