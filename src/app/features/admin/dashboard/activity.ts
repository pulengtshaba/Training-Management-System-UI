import {
  Injectable,
  signal
} from '@angular/core';

import {
  Activity,
  ActivityType
} from './activity.model';

@Injectable({
  providedIn: 'root'
})
export class ActivityService {

  private readonly activitiesState =
    signal<Activity[]>([
      {
        id: 1,
        type: 'Student',
        title: 'New student registered',
        description:
          'A new student account was created.',
        createdAt:
          new Date(Date.now() - 10 * 60 * 1000)
      },
      {
        id: 2,
        type: 'Course',
        title: 'Course updated',
        description:
          'Introduction to Angular was updated.',
        createdAt:
          new Date(Date.now() - 60 * 60 * 1000)
      },
      {
        id: 3,
        type: 'User',
        title: 'New instructor added',
        description:
          'An instructor account was created.',
        createdAt:
          new Date(Date.now() - 3 * 60 * 60 * 1000)
      }
    ]);

  readonly activities =
    this.activitiesState.asReadonly();


  addActivity(
    type: ActivityType,
    title: string,
    description: string
  ): void {

    const activity: Activity = {
      id: this.getNextId(),
      type,
      title,
      description,
      createdAt: new Date()
    };

    this.activitiesState.update(
      activities => [
        activity,
        ...activities
      ]
    );
  }


  private getNextId(): number {

    const activities =
      this.activitiesState();

    if (activities.length === 0) {
      return 1;
    }

    return Math.max(
      ...activities.map(
        activity => activity.id
      )
    ) + 1;
  }

}