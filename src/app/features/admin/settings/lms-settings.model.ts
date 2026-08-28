export type DefaultStudentStatus =
  'Active' |
  'Inactive';

export interface LmsSettings {
  platformName: string;
  supportEmail: string;
  registrationEnabled: boolean;
  maintenanceMode: boolean;
  defaultStudentStatus: DefaultStudentStatus;
}