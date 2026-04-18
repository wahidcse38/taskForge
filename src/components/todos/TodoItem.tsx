import type { Todo } from '../../types/todo';
import Badge from '../common/Badge';
import styles from './TodoItem.module.css';

interface TodoItemProps {
  todo: Todo;
}

export default function TodoItem({ todo }: TodoItemProps) {
  return (
    <div className={styles.item}>
      <span className={styles.id}>#{todo.id}</span>
      <div className={styles.content}>
        <div
          className={`${styles.title} ${todo.completed ? styles.completed : ''}`}
        >
          {todo.title}
        </div>
        <div className={styles.user}>{todo.userName}</div>
      </div>
      <Badge completed={todo.completed} />
    </div>
  );
}
