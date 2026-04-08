import styles from './Header.module.css';
import { Bell, Search, User } from 'lucide-react';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logoArea}>
        <div className={styles.logoIcon}></div>
        <h2 className={styles.brand}>InforaFlow</h2>
      </div>
      
      <div className={styles.searchBar}>
        <Search className={styles.searchIcon} />
        <input type="text" placeholder="Search analytics..." className={styles.searchInput} />
      </div>

      <div className={styles.actions}>
        <button className={styles.iconBtn}>
          <Bell className={styles.icon} />
          <span className={styles.badge}></span>
        </button>
        <button className={styles.profileBtn}>
          <div className={styles.avatar}>
            <User className={styles.userIcon} />
          </div>
          <span className={styles.userName}>Candidate</span>
        </button>
      </div>
    </header>
  );
}
