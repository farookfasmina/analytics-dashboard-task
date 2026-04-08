'use client';

import { useState, useEffect } from 'react';
import Header from '../components/Header/Header';
import MetricCard from '../components/MetricCard/MetricCard';
import AnalyticsChart from '../components/AnalyticsChart/AnalyticsChart';
import DataTable from '../components/DataTable/DataTable';
import styles from './page.module.css';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/analytics');
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className={styles.main}>
        <Header />
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '10rem', color: 'var(--text-secondary)' }}>
          <h2>Loading premium analytics...</h2>
        </div>
      </div>
    );
  }

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.dashboardHeader}>
          <div>
            <h1 className={styles.title}>Dashboard Overview</h1>
            <p className={styles.subtitle}>Welcome back! Here's what's happening today.</p>
          </div>
        </div>

        <div className={styles.metricsGrid}>
          {data?.metrics.map((metric) => (
            <MetricCard
              key={metric.id}
              title={metric.title}
              value={metric.value}
              change={metric.change}
              isPositive={metric.isPositive}
            />
          ))}
        </div>

        <div className={styles.contentGrid}>
          <AnalyticsChart data={data?.chartData} />
          <DataTable data={data?.recentTransactions} />
        </div>
      </main>
    </>
  );
}
