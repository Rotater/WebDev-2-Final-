import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventModel } from '../event.model';
import { EventCard } from '../event/event';

@Component({
  selector: 'app-upcoming-events-list',
  standalone: true,
  imports: [CommonModule, EventCard],
  templateUrl: './upcoming-events-list.html',
  styleUrl: './upcoming-events-list.css',
})
export class UpcomingEventsList {
  @Input() events: EventModel[] = [];
  @Output() eventSelected = new EventEmitter<EventModel>();
}