# LMS Admin Dashboard — Angular

A modern **Learning Management System (LMS) Admin Dashboard** built with Angular, designed to demonstrate the structure and workflow of an administrative interface for managing users, students, courses, reporting, and system configuration.

## Project Overview

This project focuses on the **administrative side of a Learning Management System**.

The goal was not only to build the UI, but to structure the application around realistic admin responsibilities and maintainable Angular features.

The project demonstrates:

* Feature-based Angular architecture
* Authentication workflows
* Admin dashboard design
* User and student management
* Course management
* Reporting interfaces
* Application settings
* API-ready frontend architecture
* Reusable components and services
* Routing and route protection
* Professional Git feature-branch workflow

## Admin Features

### Authentication

Provides the entry point into the LMS administration system.

Implemented functionality includes:

* Login
* Registration
* Authentication state handling
* Protected admin routes
* Logout workflow

### Admin Dashboard

Provides administrators with an overview of LMS activity and important actions.

Includes:

* Dashboard summary/statistics
* Recent activity
* Quick actions
* Administrative navigation

### User Management

Provides interfaces for managing LMS users.

Typical operations include:

* View users
* Search/filter users
* Create users
* Edit user information
* Manage user status and roles

### Course Management

Provides administrative functionality for managing courses.

Includes:

* Course listing
* Course creation
* Course editing
* Course status management
* Course details

### Student Management

Provides centralized management of students registered within the LMS.

Includes:

* Student listing
* Student details
* Search and filtering
* Student status management
* Enrollment-related administration

### Reports

Provides administrative reporting views for monitoring the LMS.

Designed to support reporting such as:

* User statistics
* Student activity
* Course statistics
* Enrollment information
* Administrative summaries

### Settings

Provides a centralized area for LMS configuration and administrative preferences.

## Architecture

The project follows a **feature-based Angular structure**, keeping business features separated rather than placing the entire application inside a single component hierarchy.

Example structure:

```text
src/
├── app/
│   ├── core/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   ├── models/
│   │   └── services/
│   │
│   ├── features/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── users/
│   │   ├── courses/
│   │   ├── students/
│   │   ├── reports/
│   │   └── settings/
│   │
│   ├── shared/
│   │   └── components/
│   │
│   └── app.routes.ts
│
├── environments/
└── styles/
```

The exact structure may evolve as the application grows.

## API Integration

The frontend is structured with the assumption that LMS functionality is provided through a backend REST API(Training Management Solution repo).

Example endpoints include:

```http
POST   /api/auth/login
POST   /api/auth/register

GET    /api/users
GET    /api/users/{id}
POST   /api/users
PUT    /api/users/{id}
DELETE /api/users/{id}

GET    /api/students
GET    /api/students/{id}

GET    /api/courses
GET    /api/courses/{id}
POST   /api/courses
PUT    /api/courses/{id}

GET    /api/dashboard/summary
GET    /api/dashboard/recent-activity

GET    /api/reports
GET    /api/settings
PUT    /api/settings
```

This separation allows the Angular application to remain independent of a particular backend implementation.

## Technology Stack

**Frontend**

* Angular
* TypeScript
* HTML
* CSS/SCSS
* Angular Router
* Angular HttpClient
* RxJS

**Development**

* Node.js
* npm
* Angular CLI
* Git
* GitHub

## Git Workflow

The project was developed using feature-oriented Git branches.

Examples:

```text
main
│
├── feat/authentication
├── feat/admin-dashboard
├── feat/user-management
├── feat/course-management
├── feat/student-management
├── feat/reports
└── feat/settings
```

This approach mirrors a team development workflow where features are implemented independently and integrated through pull requests.

## Running the Project

### Prerequisites

Install:

* Node.js
* npm
* Angular CLI

Clone the repository:

```bash
git clone https://github.com/pulengtshaba/Training-Management-System-UI.git
```

Navigate into the project:

```bash
cd <PROJECT-DIRECTORY>
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
ng serve
```

Open:

```text
http://localhost:4200
```

## What I Practiced

This project gave me practical experience with:

* Structuring a larger Angular application
* Designing feature boundaries
* Building reusable UI components
* Angular routing
* Route guards
* HTTP services
* Authentication workflows
* CRUD-oriented administration interfaces
* API contracts
* Git feature branches
* Pull-request-oriented development

## Future Improvements

Potential next steps include:

* Full ASP.NET Core backend integration
* JWT authentication and authorization
* Role-based access control
* Persistent SQL database integration
* Automated frontend testing
* End-to-end testing
* CI/CD
* Docker containerization
* Cloud deployment
* Production monitoring

## Demo

🎥 **Demo:** https://github.com/pulengtshaba/Training-Management-System-UI/tree/main/demos

![LMS login](./demos/login.png)
![LMS register](./demos/register.png)
![LMS Dashboard](./demos/dashboard.png)
![LMS users](./demos/users.png)
![LMS Dashboard](./demos/students.png)
![LMS Dashboard](./demos/courses.png)
![LMS Dashboard](./demos/report.png)
![LMS Dashboard](./demos/settings.png)

## Repository

Source code is available in this repository.

---

### About the Project

This project is part of my practical development work focused on building production-oriented applications and strengthening my frontend/backend integration skills.

The LMS Admin Dashboard demonstrates how I approach feature development, application structure, API integration, Git workflows, and incremental software delivery.
