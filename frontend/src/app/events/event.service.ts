import { Injectable } from '@angular/core';
import { EventModel } from './event.model';

@Injectable({
  providedIn: 'root',
})
export class EventService {

  private events: EventModel[] = [
    {
      _id: '1',
      title: 'Test1',
      description: 'This event is a test',
      location: 'Place1',
      startTime: '2026-07-06T10:00',
      endTime: '2026-07-06T11:00',
      status: 'going'
    },
    {
      _id: '2',
      title: 'Test2',
      description: 'Older Event',
      location: 'Place2',
      startTime: '2026-04-01T12:00',
      endTime: '2026-04-01T13:00',
      status: 'went'
    }
  ];

  getEvents(): EventModel[] {
    return [...this.events];
  }

  addEvent(event: EventModel) {
    event._id = Date.now().toString();
    this.events.push(event);
  }

  updateEvent(updatedEvent: EventModel) {
    const index = this.events.findIndex(
      event => event._id === updatedEvent._id
    );

    if (index !== -1) {
      this.events[index] = updatedEvent;
    }
  }

  deleteEvent(id: string) {
    this.events = this.events.filter(
      event => event._id !== id
    );
  }
}