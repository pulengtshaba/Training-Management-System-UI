export type CourseStatus =
  'Draft' |
  'Published' |
  'Archived';

export interface Course {
  id: number;
  title: string;
  code: string;
  instructor: string;
  category: string;
  status: CourseStatus;
  students: number;
}