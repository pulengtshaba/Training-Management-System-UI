import {
  Injectable,
  signal
} from '@angular/core';

import {
  LmsSettings
} from './lms-settings.model';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {

  private readonly defaultSettings:
    LmsSettings = {
      platformName: 'LMS Portal',
      supportEmail: 'support@lms.com',
      registrationEnabled: true,
      maintenanceMode: false,
      defaultStudentStatus: 'Active'
    };


  private readonly settingsState =
    signal<LmsSettings>({
      ...this.defaultSettings
    });


  readonly settings =
    this.settingsState.asReadonly();


  updateSettings(
    settings: LmsSettings
  ): void {

    this.settingsState.set({
      ...settings
    });

  }


  resetSettings(): void {

    this.settingsState.set({
      ...this.defaultSettings
    });

  }
}