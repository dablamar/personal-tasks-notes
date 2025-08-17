export interface Tag {
    id: string;
    name: string;
    color?: string; // opcional
    createdAt?: any;
  }
  
  export interface BaseItem {
    id: string;
    content: string;
    tagIds: string[];
    createdAt?: any;
  }
  
  export interface Note extends BaseItem {}
  
  export interface Task extends BaseItem {
    done: boolean;
    dueDate?: string | null;
  }
  