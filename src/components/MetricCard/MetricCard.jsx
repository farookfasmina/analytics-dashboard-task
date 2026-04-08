import styles from './MetricCard.module.css';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function MetricCard({ title, value, change, isPositive }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.valueRow}>
        <span className={styles.value}>{value}</span>
      </div>
      <div className={`${styles.changeBadge} ${isPositive ? styles.positive : styles.negative}`}>
        {isPositive ? <ArrowUpRight className={styles.icon} /> : <ArrowDownRight className={styles.icon} />}
        <span>{change}</span>
      </div>
    </div>
  );
}
