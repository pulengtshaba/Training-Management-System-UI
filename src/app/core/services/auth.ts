import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private readonly sessionKey = 'lms_user';

  login(
    email: string,
    password: string
  ): boolean {

    if (
      email === 'admin@lms.com' &&
      password === 'Admin123!'
    ) {

      const user: User = {
        id: 1,
        firstName: 'LMS',
        lastName: 'Administrator',
        email: email,
        role: 'Admin'
      };

      sessionStorage.setItem(
        this.sessionKey,
        JSON.stringify(user)
      );

      return true;
    }

    return false;
  }


  logout(): void {

    sessionStorage.removeItem(
      this.sessionKey
    );

  }


  isAuthenticated(): boolean {

    return sessionStorage.getItem(
      this.sessionKey
    ) !== null;

  }


  getCurrentUser(): User | null {

    const userJson =
      sessionStorage.getItem(
        this.sessionKey
      );

    if (!userJson) {
      return null;
    }

    return JSON.parse(userJson) as User;
  }

}