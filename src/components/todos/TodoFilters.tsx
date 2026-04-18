import type { User, StatusFilter } from '../../types/todo';
import { useTodoFilterStore } from '../../store/todoFilterStore';
import styles from './TodoFilters.module.css';

interface TodoFiltersProps {
  users: User[];
}

export default function TodoFilters({ users }: TodoFiltersProps) {
  const { userId, status, setUserId, setStatus, resetFilters } =
    useTodoFilterStore();

  return (
    <div className={styles.filters}>
      <div className={styles.filterGroup}>
        <label htmlFor="user-filter">User</label>
        <select
          id="user-filter"
          value={userId ?? ''}
          onChange={(e) =>
            setUserId(e.target.value ? Number(e.target.value) : null)
          }
        >
          <option value="">All Users</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.filterGroup}>
        <label htmlFor="status-filter">Status</label>
        <select
          id="status-filter"
          value={status}
          onChange={(e) => setStatus(e.target.value as StatusFilter)}
        >
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      <button className={styles.resetBtn} onClick={resetFilters}>
        Reset Filters
      </button>
    </div>
  );
}
