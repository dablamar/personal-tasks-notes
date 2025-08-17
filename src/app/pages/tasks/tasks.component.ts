import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Tag, Task } from '../../models';
import { DataService } from '../../services/data.service';
import { TagSelectorComponent } from '../../shared/components/tag-selector/tag-selector.component';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-tasks',
  imports: [CommonModule, MatCardModule, MatChipsModule, MatSlideToggleModule, TagSelectorComponent, MatButtonModule, FormsModule],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.scss'
})
export class TasksComponent implements OnInit {
  tags: Tag[] = [];
  selectedTagIds: string[] = [];
  tasks: Task[] = [];
  showDone = true;

  constructor(private data: DataService) {}
  ngOnInit(): void {
    this.data.getTags().subscribe(tags => this.tags = tags);
    this.load();
  }

  load() {
    this.data.getTasks(this.selectedTagIds).subscribe(tasks => {
      this.tasks = this.showDone ? tasks : tasks.filter(t => !t.done);
    });
  }

  toggleDone(task: Task) {
    this.data.toggleTask(task);
  }

  getTagName(id: string): string {
    return this.tags.find(t => t.id === id)?.name || id;
  }
}
