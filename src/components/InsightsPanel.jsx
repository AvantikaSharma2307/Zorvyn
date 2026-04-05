import React, { useMemo } from 'react';
import { TrendingUp, AlertCircle, Calendar } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

export const InsightsPanel = () => {
  const { transactions } = useFinance();

  const insights = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');

    const categoryTotals = {};
    expenses.forEach(t => {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
    });

    const highestCategory = Object.entries(categoryTotals)
      .sort((a, b) => b[1] - a[1])[0];

    const now = new Date();
    const thisMonth = now.getMonth();
    const lastMonth = thisMonth === 0 ? 11 : thisMonth - 1;

    const thisMonthExpenses = expenses
      .filter(t => new Date(t.date).getMonth() === thisMonth)
      .reduce((sum, t) => sum + t.amount, 0);

    const lastMonthExpenses = expenses
      .filter(t => new Date(t.date).getMonth() === lastMonth)
      .reduce((sum, t) => sum + t.amount, 0);

    const monthlyChange =
      lastMonthExpenses > 0
        ? (
            ((thisMonthExpenses - lastMonthExpenses) /
              lastMonthExpenses) *
            100
          ).toFixed(1)
        : 0;

    const daysWithExpenses = new Set(
      expenses.map(t => t.date)
    ).size;

    const avgDaily =
      daysWithExpenses > 0
        ? expenses.reduce((sum, t) => sum + t.amount, 0) /
          daysWithExpenses
        : 0;

    return {
      highestCategory: highestCategory
        ? highestCategory[0]
        : 'N/A',
      highestAmount: highestCategory
        ? highestCategory[1]
        : 0,
      monthlyChange,
      avgDaily,
    };
  }, [transactions]);

  const insightCards = [
    {
      icon: TrendingUp,
      title: 'Highest Spending Category',
      value: insights.highestCategory,
      subtitle: `₹${insights.highestAmount.toLocaleString()}`,
    },
    {
      icon: Calendar,
      title: 'Monthly Comparison',
      value: `${insights.monthlyChange > 0 ? '+' : ''}${insights.monthlyChange}%`,
      subtitle:
        insights.monthlyChange > 0
          ? 'Increase from last month'
          : 'Decrease from last month',
    },
    {
      icon: AlertCircle,
      title: 'Average Daily Spending',
      value: `₹${insights.avgDaily.toFixed(2)}`,
      subtitle: 'Based on active days',
    },
  ];

  return (
    <div
      className="border rounded-md p-6"
      style={{
        backgroundColor: "hsl(var(--card))",
        borderColor: "hsl(var(--border))",
      }}
    >
      <h3 className="text-xl font-semibold mb-4">Insights</h3>

      <div className="space-y-4">
        {insightCards.map((insight) => {
          const Icon = insight.icon;

          return (
            <div
              key={insight.title}
              className="flex items-start gap-3 p-4 border rounded-md transition"
              style={{
                borderColor: "hsl(var(--border))",
              }}
            >
              {/* Icon box */}
              <div
                className="p-2 rounded-md"
                style={{
                  backgroundColor: "hsl(var(--primary) / 0.1)",
                }}
              >
                <Icon
                  className="w-5 h-5"
                  style={{ color: "hsl(var(--primary))" }}
                />
              </div>

              {/* Content */}
              <div className="flex-1">
                <p
                  className="text-xs uppercase font-medium mb-1"
                  style={{
                    color: "hsl(var(--muted-foreground))",
                  }}
                >
                  {insight.title}
                </p>

                <p className="text-xl font-semibold">
                  {insight.value}
                </p>

                <p
                  className="text-sm mt-1"
                  style={{
                    color: "hsl(var(--muted-foreground))",
                  }}
                >
                  {insight.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};