import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useFinance } from '../context/FinanceContext';

export const BalanceTrendChart = () => {
  const { transactions } = useFinance();

  const chartData = useMemo(() => {
    const sortedTransactions = [...transactions].sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );

    let runningBalance = 0;
    const dataPoints = {};

    sortedTransactions.forEach(t => {
      runningBalance += t.type === 'income' ? t.amount : -t.amount;
      dataPoints[t.date] = runningBalance;
    });

    return Object.entries(dataPoints)
      .map(([date, balance]) => ({
        date: new Date(date).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        }),
        balance,
      }))
      .slice(-30);
  }, [transactions]);

  return (
    <div
      className="rounded-md p-6 border"
      style={{
        backgroundColor: "hsl(var(--card))",
        borderColor: "hsl(var(--border))",
      }}
      data-testid="balance-trend-chart"
    >
      <h3 className="text-xl font-semibold tracking-tight mb-4">
        Balance Trend (Last 30 Days)
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="hsl(var(--border))"
          />

          <XAxis
            dataKey="date"
            tick={{ fill: 'hsl(var(--muted-foreground))' }}
            style={{ fontSize: '12px' }}
          />

          <YAxis
            tick={{ fill: 'hsl(var(--muted-foreground))' }}
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => `$${value.toLocaleString()}`}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '6px',
            }}
            formatter={(value) => [`₹${value.toLocaleString()}`, 'Balance']}
          />

          <Line
            type="monotone"
            dataKey="balance"
            stroke="hsl(var(--primary))"
            strokeWidth={2}
            dot={{ fill: 'hsl(var(--primary))', r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};