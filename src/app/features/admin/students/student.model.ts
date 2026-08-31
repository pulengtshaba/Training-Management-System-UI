export type StudentStatus =
  'Active' |
  'Inactive' |
  'Suspended';

export interface Student {
  id: number;
  studentNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  status: StudentStatus;
  enrolledCourseIds: number[];
}