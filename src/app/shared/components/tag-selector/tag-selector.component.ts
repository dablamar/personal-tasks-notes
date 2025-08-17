import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { Tag } from '../../../models';

@Component({
  selector: 'app-tag-selector',
  standalone: true,
  imports: [CommonModule, MatChipsModule, MatIconModule, MatSelectModule, FormsModule],
  templateUrl: './tag-selector.component.html',
  styleUrl: './tag-selector.component.scss'
})
export class TagSelectorComponent {
  @Input() tags: Tag[] = [];
  @Input() selected: string[] = [];
  @Input() placeholder = 'Selecciona tags';
  @Output() selectedChange = new EventEmitter<string[]>();

  getTagName(id: string): string {
    const tag = this.tags.find((tag: Tag) => tag.id === id);
    return tag?.name || id;
  }
}
