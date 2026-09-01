import { Injectable, signal } from '@angular/core';

import { AdminUser } from './admin-user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private readonly usersState = signal<AdminUser[]>([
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
  ]);

  readonly users = this.usersState.asReadonly();

  addUser(user: Omit<AdminUser, 'id'>): void {

    const newUser: AdminUser = {
      id: this.getNextId(),
      ...user
    };

    this.usersState.update(users => [
      ...users,
      newUser
    ]);
  }

  updateUser(updatedUser: AdminUser): void {

    this.usersState.update(users =>
      users.map(user =>
        user.id === updatedUser.id
          ? updatedUser
          : user
      )
    );
  }

  deleteUser(id: number): void {

    this.usersState.update(users =>
      users.filter(user => user.id !== id)
    );
  }

  private getNextId(): number {

    const users = this.usersState();

    if (users.length === 0) {
      return 1;
    }

    return Math.max(
      ...users.map(user => user.id)
    ) + 1;
  }
}