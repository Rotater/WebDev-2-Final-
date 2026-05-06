import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpcomingEventsList } from './upcoming-events-list';

describe('UpcomingEventsList', () => {
  let component: UpcomingEventsList;
  let fixture: ComponentFixture<UpcomingEventsList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpcomingEventsList],
    }).compileComponents();

    fixture = TestBed.createComponent(UpcomingEventsList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
