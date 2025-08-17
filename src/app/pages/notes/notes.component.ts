import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { Tag, Note } from '../../models';
import { DataService } from '../../services/data.service';
import { TagSelectorComponent } from '../../shared/components/tag-selector/tag-selector.component';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  standalone: true,
  selector: 'app-notes',
  imports: [CommonModule, MatCardModule, TagSelectorComponent, MatChipsModule],
  templateUrl: './notes.component.html',
  styleUrl: './notes.component.scss'
})
export class NotesComponent implements OnInit {
  tags: Tag[] = [];
  selectedTagIds: string[] = [];
  notes: Note[] = [];

  constructor(private data: DataService) {}
  ngOnInit(): void {
    this.data.getTags().subscribe(tags => this.tags = tags);
    this.load();
  }

  load() {
    this.data.getNotes(this.selectedTagIds).subscribe(notes => this.notes = notes);
  }

  getTagName(id: string): string {
    return this.tags.find(t => t.id === id)?.name || id;
  }
}
