import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventModel } from '../event.model';
import { EventCard } from '../event/event';

@Component({
  selector: 'app-past-events-list',
  standalone: true,
  imports: [CommonModule, EventCard],
  templateUrl: './past-events-list.html',
  styleUrl: './past-events-list.css',
})
export class PastEventsList {
  @Input() events: EventModel[] = [];
  @Output() eventSelected = new EventEmitter<EventModel>();
}