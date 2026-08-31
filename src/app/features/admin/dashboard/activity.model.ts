export type ActivityType =
  'User' |
  'Student' |
  'Course' |
  'System';

export interface Activity {
  id: number;
  type: ActivityType;
  title: string;
  description: string;
  createdAt: Date;
}