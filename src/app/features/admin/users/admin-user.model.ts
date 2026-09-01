export type UserRole =
  'Admin' |
  'Instructor' |
  'Student';

export type UserStatus =
  'Active' |
  'Inactive';

export interface AdminUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  status: UserStatus;
}