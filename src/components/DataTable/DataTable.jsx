import { useState } from 'react';
import styles from './DataTable.module.css';

export default function DataTable({ data }) {
  const [filter, setFilter] = useState('All');

  if (!data || data.length === 0) return <div className={styles.container}>No recent transactions.</div>;

  const filteredData = filter === 'All' 
    ? data 
    : data.filter(item => item.status === filter);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>Recent Activity</h3>
        <select 
          className={styles.filterDropdown}
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
          <option value="Failed">Failed</option>
        </select>
      </div>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item) => (
              <tr key={item.id} className={styles.row}>
                <td className={styles.cellId}>{item.id}</td>
                <td>{item.user}</td>
                <td className={styles.cellDate}>{item.date}</td>
                <td className={styles.cellAmount}>{item.amount}</td>
                <td>
                  <span className={`${styles.statusBadge} ${styles[item.status.toLowerCase()]}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
