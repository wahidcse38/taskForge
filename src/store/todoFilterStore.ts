import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { StatusFilter } from '../types/todo';

interface TodoFilterState {
  userId: number | null;
  status: StatusFilter;
  currentPage: number;
  itemsPerPage: number;
  setUserId: (userId: number | null) => void;
  setStatus: (status: StatusFilter) => void;
  setCurrentPage: (page: number) => void;
  resetFilters: () => void;
}

export const useTodoFilterStore = create<TodoFilterState>()(
  persist(
    (set) => ({
      userId: null,
      status: 'all',
      currentPage: 1,
      itemsPerPage: 10,
      setUserId: (userId) => set({ userId, currentPage: 1 }),
      setStatus: (status) => set({ status, currentPage: 1 }),
      setCurrentPage: (currentPage) => set({ currentPage }),
      resetFilters: () =>
        set({ userId: null, status: 'all', currentPage: 1 }),
    }),
    { name: 'todo-filters' },
  ),
);
