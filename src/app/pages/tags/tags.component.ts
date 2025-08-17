import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { DataService } from '../../services/data.service';
import { Tag } from '../../models';

@Component({
  standalone: true,
  selector: 'app-tags',
  imports: [CommonModule, FormsModule, MatListModule, MatButtonModule, MatInputModule],
  templateUrl: './tags.component.html',
  styleUrl: './tags.component.scss'
})
export class TagsComponent implements OnInit {
  tags: Tag[] = [];
  newTag = '';

  constructor(private data: DataService) {}
  ngOnInit(): void {
    this.data.getTags().subscribe(tags => this.tags = tags);
  }

  async addTag() {
    const name = this.newTag.trim();
    if (!name) return;
    await this.data.addTag(name);
    this.newTag = '';
  }

  async deleteTag(tag: Tag) {
    await this.data.deleteTag(tag.id);
  }
}
