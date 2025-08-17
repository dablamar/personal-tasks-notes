import { TestBed } from '@angular/core/testing';
import { TasksComponent } from '../app/pages/tasks/tasks.component';

describe('TasksComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasksComponent]
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(TasksComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
