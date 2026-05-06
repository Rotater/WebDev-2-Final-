import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EventModel } from '../event.model';
import { EventService } from '../event.service';

@Component({
  selector: 'app-edit-event',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-event.html',
  styleUrl: './edit-event.css',
})
export class EditEvent implements OnInit {
  @Input() eventToEdit: EventModel | null = null;
  @Output() formClosed = new EventEmitter<void>();

  title = '';
  description = '';
  location = '';
  startTime = '';
  endTime = '';
  status = '';

  constructor(private eventService: EventService) {}

  ngOnInit() {
    if (this.eventToEdit) {
      this.title = this.eventToEdit.title;
      this.description = this.eventToEdit.description || '';
      this.location = this.eventToEdit.location || '';
      this.startTime = this.eventToEdit.startTime;
      this.endTime = this.eventToEdit.endTime;
      this.status = this.eventToEdit.status || '';
    }
  }

  submitForm() {
    const event: EventModel = {
      _id: this.eventToEdit?._id,
      title: this.title,
      description: this.description,
      location: this.location,
      startTime: this.startTime,
      endTime: this.endTime,
      status: this.status
    };

    if (this.eventToEdit) {
      this.eventService.updateEvent(event);
    } else {
      this.eventService.addEvent(event);
    }

    this.formClosed.emit();
  }

  deleteEvent() {
    if (this.eventToEdit?._id) {
      this.eventService.deleteEvent(this.eventToEdit._id);
      this.formClosed.emit();
    }
  }

  cancel() {
    this.formClosed.emit();
  }
}