import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { EventModel } from '../event.model';

@Component({
  selector: 'app-event',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './event.html',
  styleUrl: './event.css',
})
export class EventCard {
  @Input() event!: EventModel;
  @Output() eventClicked = new EventEmitter<EventModel>();

  isOngoing(): boolean {
    const now = new Date();
    return new Date(this.event.startTime) <= now && new Date(this.event.endTime) >= now;
  }

  editEvent() {
    this.eventClicked.emit(this.event);
  }
}