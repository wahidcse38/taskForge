import { NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

export default function Navbar() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `${styles.link} ${isActive ? styles.active : ''}`;

  return (
    <nav className={styles.nav}>
      <div className={styles.navInner}>
        <NavLink to="/todos" className={linkClass}>
          Todos
        </NavLink>
        <NavLink to="/form-builder" className={linkClass}>
          Form Builder
        </NavLink>
        <NavLink to="/form-preview" className={linkClass}>
          Preview
        </NavLink>
      </div>
    </nav>
  );
}
