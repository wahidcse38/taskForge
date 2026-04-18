import type { Todo } from '../../types/todo';
import TodoItem from './TodoItem';
import styles from './TodoList.module.css';

interface TodoListProps {
  todos: Todo[];
  totalCount: number;
}

export default function TodoList({ todos, totalCount }: TodoListProps) {
  return (
    <>
      <p className={styles.count}>{totalCount} todos found</p>
      <div className={styles.list}>
        {todos.length === 0 ? (
          <div className={styles.empty}>No todos match your filters.</div>
        ) : (
          todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
        )}
      </div>
    </>
  );
}
