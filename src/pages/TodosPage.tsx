import { useMemo } from 'react';
import { useTodosWithUsers } from '../hooks/useTodosWithUsers';
import { useTodoFilterStore } from '../store/todoFilterStore';
import TodoFilters from '../components/todos/TodoFilters';
import TodoList from '../components/todos/TodoList';
import Pagination from '../components/common/Pagination';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import styles from './TodosPage.module.css';

export default function TodosPage() {
  const { todos, users, isLoading, isError, error, refetch } =
    useTodosWithUsers();
  const { userId, status, currentPage, itemsPerPage, setCurrentPage } =
    useTodoFilterStore();

  const filtered = useMemo(() => {
    return todos.filter((t) => {
      if (userId !== null && t.userId !== userId) return false;
      if (status === 'completed' && !t.completed) return false;
      if (status === 'pending' && t.completed) return false;
      return true;
    });
  }, [todos, userId, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);

  const paginated = useMemo(() => {
    const start = (safePage - 1) * itemsPerPage;
    return filtered.slice(start, start + itemsPerPage);
  }, [filtered, safePage, itemsPerPage]);

  if (isLoading) return <Loader />;
  if (isError)
    return (
      <ErrorMessage
        message={error?.message ?? 'Something went wrong'}
        onRetry={refetch}
      />
    );

  return (
    <div>
      <h1 className={styles.heading}>Todo List</h1>
      <TodoFilters users={users} />
      <TodoList todos={paginated} totalCount={filtered.length} />
      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
