import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  AdminUser,
  UserRole,
  UserStatus
} from './admin-user.model';

@Component({
  selector: 'app-users',
  imports: [
    FormsModule
  ],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users {

  searchTerm = '';

  showUserForm = false;

  editingUserId: number | null = null;


  users: AdminUser[] = [

    {
      id: 1,
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@example.com',
      role: 'Student',
      status: 'Active'
    },

    {
      id: 2,
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah.johnson@example.com',
      role: 'Instructor',
      status: 'Active'
    },

    {
      id: 3,
      firstName: 'Michael',
      lastName: 'Brown',
      email: 'michael.brown@example.com',
      role: 'Student',
      status: 'Inactive'
    },

    {
      id: 4,
      firstName: 'Emily',
      lastName: 'Davis',
      email: 'emily.davis@example.com',
      role: 'Admin',
      status: 'Active'
    }

  ];


  userForm = {
    firstName: '',
    lastName: '',
    email: '',
    role: 'Student' as UserRole,
    status: 'Active' as UserStatus
  };


  get filteredUsers(): AdminUser[] {

    const search =
      this.searchTerm
        .trim()
        .toLowerCase();

    if (!search) {
      return this.users;
    }

    return this.users.filter(user => {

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

  }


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

      const user =
        this.users.find(
          user =>
            user.id === this.editingUserId
        );

      if (user) {

        user.firstName =
          this.userForm.firstName;

        user.lastName =
          this.userForm.lastName;

        user.email =
          this.userForm.email;

        user.role =
          this.userForm.role;

        user.status =
          this.userForm.status;

      }

    } else {

      const newUser: AdminUser = {

        id: this.getNextId(),

        firstName:
          this.userForm.firstName,

        lastName:
          this.userForm.lastName,

        email:
          this.userForm.email,

        role:
          this.userForm.role,

        status:
          this.userForm.status

      };

      this.users.push(newUser);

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

    this.users =
      this.users.filter(
        existingUser =>
          existingUser.id !== user.id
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


  private getNextId(): number {

    if (this.users.length === 0) {
      return 1;
    }

    return Math.max(
      ...this.users.map(user => user.id)
    ) + 1;

  }

}