import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../api/queryKeys';
import { fetchTodos } from '../api/todoApi';

export function useTodos() {
  return useQuery({
    queryKey: queryKeys.todos,
    queryFn: fetchTodos,
  });
}
