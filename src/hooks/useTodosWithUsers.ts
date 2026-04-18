import { useMemo } from 'react';
import type { Todo } from '../types/todo';
import { useTodos } from './useTodos';
import { useUsers } from './useUsers';

export function useTodosWithUsers() {
  const todosQuery = useTodos();
  const usersQuery = useUsers();

  const todos: Todo[] = useMemo(() => {
    if (!todosQuery.data || !usersQuery.data) return [];
    const userMap = new Map(usersQuery.data.map((u) => [u.id, u.name]));
    return todosQuery.data.map((t) => ({
      ...t,
      userName: userMap.get(t.userId) ?? 'Unknown',
    }));
  }, [todosQuery.data, usersQuery.data]);

  return {
    todos,
    users: usersQuery.data ?? [],
    isLoading: todosQuery.isLoading || usersQuery.isLoading,
    isError: todosQuery.isError || usersQuery.isError,
    error: todosQuery.error || usersQuery.error,
    refetch: () => {
      todosQuery.refetch();
      usersQuery.refetch();
    },
  };
}
