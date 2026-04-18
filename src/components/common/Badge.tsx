import styles from './Badge.module.css';

interface BadgeProps {
  completed: boolean;
}

export default function Badge({ completed }: BadgeProps) {
  return (
    <span
      className={`${styles.badge} ${completed ? styles.completed : styles.pending}`}
    >
      {completed ? 'Completed' : 'Pending'}
    </span>
  );
}
