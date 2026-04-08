import { NextResponse } from 'next/server';

// Dummy Data
export async function GET() {
  const data = {
    metrics: [
      { id: 'users', title: 'Total Users', value: '1,248', change: '+12%', isPositive: true },
      {id: 'revenue', title: 'Monthly Revenue', value: '$34,200', change: '+8.4%', isPositive: true },
      { id: 'tasks', title: 'Active Tasks', value: '142', change: '-4%', isPositive: false }
    ],
    chartData: [
      { name: 'Jan', value: 400 },
      { name: 'Feb', value: 300 },
      { name: 'Mar', value: 550 },
      { name: 'Apr', value: 450 },
      { name: 'May', value: 700 },
      { name: 'Jun', value: 650 },
      { name: 'Jul', value: 800 },
    ],
    recentTransactions: [
      { id: 'TRX-101', user: 'Alice Smith', amount: '$420', status: 'Completed', date: '2026-04-08' },
      { id: 'TRX-102', user: 'Bob Johnson', amount: '$150', status: 'Pending', date: '2026-04-07' },
      { id: 'TRX-103', user: 'Carol Williams', amount: '$890', status: 'Completed', date: '2026-04-06' },
      { id: 'TRX-104', user: 'David Brown', amount: '$210', status: 'Failed', date: '2026-04-05' },
    ]
  };

  // Simulate slight network delay to show off loading states
  await new Promise((resolve) => setTimeout(resolve, 800));

  return NextResponse.json(data);
}
