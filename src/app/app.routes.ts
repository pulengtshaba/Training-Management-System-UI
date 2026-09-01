import { Routes } from '@angular/router';

import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';

import { AdminLayout } from './features/admin/admin-layout/admin-layout';
import { Dashboard } from './features/admin/dashboard/dashboard';
import { Users } from './features/admin/users/users';
import { Students } from './features/admin/students/students';
import { Courses } from './features/admin/courses/courses';
import { Reports } from './features/admin/reports/reports';
import { Settings } from './features/admin/settings/settings';

import { authGuard } from './core/guards/auth-guard';
import { guestGuard } from './core/guards/guest-guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login,
    canActivate: [guestGuard]
  },

  {
    path: 'register',
    component: Register,
    canActivate: [guestGuard]
  },

  {
    path: 'admin',
    component: AdminLayout,
    canActivate: [authGuard],

    children: [

      {
        path: '',
        component: Dashboard
      },

      {
        path: 'users',
        component: Users
      },

      {
        path: 'students',
        component: Students
      },

      {
        path: 'courses',
        component: Courses
      },

      {
        path: 'reports',
        component: Reports
      },

      {
        path: 'settings',
        component: Settings
      }

    ]
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];