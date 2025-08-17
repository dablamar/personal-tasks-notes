import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { DataService } from '../../services/data.service';
import { Tag } from '../../models';
import { TagSelectorComponent } from '../../shared/components/tag-selector/tag-selector.component';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [CommonModule, FormsModule, MatCardModule, MatButtonModule, MatInputModule, MatSnackBarModule, TagSelectorComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  text = '';
  tags: Tag[] = [];
  selectedTagIds: string[] = [];

  constructor(private data: DataService, private snack: MatSnackBar) {}
  ngOnInit(): void {
    this.data.getTags().subscribe(tags => this.tags = tags);
  }

  async addAsNote() {
    if (!this.text.trim()) return;
    await this.data.addNote(this.text, this.selectedTagIds);
    this.snack.open('Nota añadida', 'OK', { duration: 2000 });
    this.reset();
  }

  async addAsTask() {
    if (!this.text.trim()) return;
    await this.data.addTask(this.text, this.selectedTagIds);
    this.snack.open('Tarea añadida', 'OK', { duration: 2000 });
    this.reset();
  }

  private reset() {
    this.text = '';
    this.selectedTagIds = [];
  }
}
