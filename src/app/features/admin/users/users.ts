import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ActivityService
} from '../dashboard/activity';

import {
  AdminUser,
  UserRole,
  UserStatus
} from './admin-user.model';

import { UserService } from './user';

@Component({
  selector: 'app-users',
  imports: [
    FormsModule
  ],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users {

  private readonly userService =
    inject(UserService);

  private readonly activityService = inject(ActivityService);

  searchTerm = signal('');

  showUserForm = false;

  editingUserId: number | null = null;

  readonly filteredUsers = computed(() => {

    const users =
      this.userService.users();

    const search =
      this.searchTerm()
        .trim()
        .toLowerCase();

    if (!search) {
      return users;
    }

    return users.filter(user => {

      const fullName =
        `${user.firstName} ${user.lastName}`
          .toLowerCase();

      return (
        fullName.includes(search) ||
        user.email
          .toLowerCase()
          .includes(search) ||
        user.role
          .toLowerCase()
          .includes(search) ||
        user.status
          .toLowerCase()
          .includes(search)
      );

    });
  });


  userForm = {
    firstName: '',
    lastName: '',
    email: '',
    role: 'Student' as UserRole,
    status: 'Active' as UserStatus
  };


  openAddUser(): void {

    this.editingUserId = null;

    this.resetForm();

    this.showUserForm = true;
  }


  editUser(user: AdminUser): void {

    this.editingUserId = user.id;

    this.userForm = {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      status: user.status
    };

    this.showUserForm = true;
  }


  saveUser(): void {

    if (
      !this.userForm.firstName.trim() ||
      !this.userForm.lastName.trim() ||
      !this.userForm.email.trim()
    ) {
      return;
    }

    if (this.editingUserId !== null) {

      const updatedUser: AdminUser = {
        id: this.editingUserId,
        firstName: this.userForm.firstName,
        lastName: this.userForm.lastName,
        email: this.userForm.email,
        role: this.userForm.role,
        status: this.userForm.status
      };

      this.userService.updateUser(
        updatedUser
      );

      this.activityService.addActivity(
  'User',
  'User updated',
  `${updatedUser.firstName} ${updatedUser.lastName} was updated.`
);

    } else {

      this.userService.addUser({
        firstName: this.userForm.firstName,
        lastName: this.userForm.lastName,
        email: this.userForm.email,
        role: this.userForm.role,
        status: this.userForm.status
      });

      this.activityService.addActivity(
  'User',
  'New user created',
  `${this.userForm.firstName} ${this.userForm.lastName} was added.`
);
    }

    this.closeForm();
  }


  deleteUser(user: AdminUser): void {

    const confirmed =
      window.confirm(
        `Delete ${user.firstName} ${user.lastName}?`
      );

    if (!confirmed) {
      return;
    }

    this.userService.deleteUser(
      user.id
    );

    this.activityService.addActivity(
  'User',
  'User deleted',
  `${user.firstName} ${user.lastName} was removed.`
);
  }


  closeForm(): void {

    this.showUserForm = false;

    this.editingUserId = null;

    this.resetForm();
  }


  private resetForm(): void {

    this.userForm = {
      firstName: '',
      lastName: '',
      email: '',
      role: 'Student',
      status: 'Active'
    };
  }
}