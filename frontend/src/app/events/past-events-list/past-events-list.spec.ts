import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PastEventsList } from './past-events-list';

describe('PastEventsList', () => {
  let component: PastEventsList;
  let fixture: ComponentFixture<PastEventsList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PastEventsList],
    }).compileComponents();

    fixture = TestBed.createComponent(PastEventsList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
