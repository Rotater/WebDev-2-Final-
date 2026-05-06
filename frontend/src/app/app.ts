import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EventModel } from './events/event.model';
import { EventService } from './events/event.service';
import { EditEvent } from './events/edit-event/edit-event';
import { PastEventsList } from './events/past-events-list/past-events-list';
import { UpcomingEventsList } from './events/upcoming-events-list/upcoming-events-list';
import { Header } from './header/header';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    Header,
    Footer,
    EditEvent,
    PastEventsList,
    UpcomingEventsList
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  events: EventModel[] = [];
  selectedEvent: EventModel | null = null;
  showForm = false;

  constructor(private eventService: EventService) {}

  ngOnInit() {
    this.loadEvents();
  }

  loadEvents() {
    this.events = this.eventService.getEvents();
  }

  get pastEvents() {
    const now = new Date();

    return this.events
      .filter(event => new Date(event.endTime) < now)
      .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
  }

  get upcomingEvents() {
    const now = new Date();

    return this.events
      .filter(event => new Date(event.endTime) >= now)
      .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
  }

  openAddForm() {
    this.selectedEvent = null;
    this.showForm = true;
  }

  openEditForm(event: EventModel) {
    this.selectedEvent = event;
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.selectedEvent = null;
    this.loadEvents();
  }
}