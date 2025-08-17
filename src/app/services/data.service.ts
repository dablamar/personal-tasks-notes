import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc, collectionData, doc, updateDoc, deleteDoc, query, orderBy, where } from '@angular/fire/firestore';
import { Tag, Note, Task } from '../models';
import { Observable } from 'rxjs';
import { Timestamp } from 'firebase/firestore';

@Injectable({ providedIn: 'root' })
export class DataService {

  private tagsCol;
  private notesCol;
  private tasksCol;
  
  constructor(private firestore: Firestore) {
    this.tagsCol = collection(this.firestore, 'tags');
    this.notesCol = collection(this.firestore, 'notes');
    this.tasksCol = collection(this.firestore, 'tasks');
  }

  // Tags
  getTags(): Observable<Tag[]> {
    const q = query(this.tagsCol, orderBy('name'));
    return collectionData(q, { idField: 'id' }) as Observable<Tag[]>;
  }

  async addTag(name: string, color?: string) {
    if (!name.trim()) return;
    await addDoc(this.tagsCol, {
      name: name.trim(),
      color: color || null,
      createdAt: Timestamp.now()
    });
  }

  async deleteTag(id: string) {
    await deleteDoc(doc(this.firestore, 'tags', id));
  }

  // Notes
  getNotes(selectedTagIds: string[] = []): Observable<Note[]> {
    let q;
    if (selectedTagIds.length) {
      q = query(this.notesCol, where('tagIds', 'array-contains-any', selectedTagIds), orderBy('createdAt', 'desc'));
    } else {
      q = query(this.notesCol, orderBy('createdAt', 'desc'));
    }
    return collectionData(q, { idField: 'id' }) as Observable<Note[]>;
  }

  async addNote(content: string, tagIds: string[] = []) {
    await addDoc(this.notesCol, {
      content: content.trim(),
      tagIds,
      createdAt: Timestamp.now()
    });
  }

  // Tasks
  getTasks(selectedTagIds: string[] = [], showDone: boolean | null = null): Observable<Task[]> {
    let qBase;
    if (selectedTagIds.length) {
      qBase = query(this.tasksCol, where('tagIds', 'array-contains-any', selectedTagIds), orderBy('createdAt', 'desc'));
    } else {
      qBase = query(this.tasksCol, orderBy('createdAt', 'desc'));
    }
    // Filtrado por done se hará en el template para mantener sencillez y evitar índices adicionales
    return collectionData(qBase, { idField: 'id' }) as Observable<Task[]>;
  }

  async addTask(content: string, tagIds: string[] = []) {
    await addDoc(this.tasksCol, {
      content: content.trim(),
      tagIds,
      done: false,
      createdAt: Timestamp.now()
    });
  }

  async toggleTask(task: Task) {
    const ref = doc(this.firestore, 'tasks', task.id);
    await updateDoc(ref, { done: !task.done });
  }
}
