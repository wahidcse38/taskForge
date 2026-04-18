import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import styles from './Layout.module.css';

const pageTitles: Record<string, string> = {
  '/todos': 'Todo List',
  '/form-builder': 'Create Form',
  '/form-preview': 'Preview & Submit Form',
};

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = pageTitles[pathname] || "Todo & Form Builder App";
  }, [pathname]);

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <Outlet />
      </main>
    </>
  );
}
