import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { ContactDashboard } from './contact-dashboard/contact-dashboard';
import { EventsDashboard } from './events-dashboard/events-dashboard';
import { GalleryDashboard } from './gallery-dashboard/gallery-dashboard';
import { NoticeDashboard } from './notice-dashboard/notice-dashboard';
import { TeachersDashboard } from './teachers-dashboard/teachers-dashboard';

@Component({
  selector: 'app-dashboard',
  imports: [TeachersDashboard, ContactDashboard, EventsDashboard, GalleryDashboard, NoticeDashboard],
  templateUrl: './dashboard.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  selectDashboard = signal<string>('contact');
}
