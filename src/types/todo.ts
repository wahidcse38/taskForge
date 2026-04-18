export interface TodoRaw {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
}

export interface Todo extends TodoRaw {
  userName: string;
}

export type StatusFilter = 'all' | 'completed' | 'pending';

export interface TodoFilters {
  userId: number | null;
  status: StatusFilter;
  currentPage: number;
  itemsPerPage: number;
}
