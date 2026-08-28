import {
  Component,
  inject
} from '@angular/core';

import {
  FormsModule
} from '@angular/forms';

import {
  LmsSettings
} from './lms-settings.model';

import {
  SettingsService
} from './settings.service';

@Component({
  selector: 'app-settings',
  imports: [
    FormsModule
  ],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class Settings {

  private readonly settingsService =
    inject(SettingsService);


  settingsForm: LmsSettings = {
    ...this.settingsService.settings()
  };


  savedMessage = '';


  saveSettings(): void {

    this.settingsService.updateSettings(
      this.settingsForm
    );

    this.savedMessage =
      'Settings saved successfully.';

    window.setTimeout(() => {
      this.savedMessage = '';
    }, 2500);

  }


  resetSettings(): void {

    const confirmed =
      window.confirm(
        'Reset all LMS settings to their default values?'
      );

    if (!confirmed) {
      return;
    }

    this.settingsService.resetSettings();

    this.settingsForm = {
      ...this.settingsService.settings()
    };

    this.savedMessage =
      'Settings restored to defaults.';

  }
}