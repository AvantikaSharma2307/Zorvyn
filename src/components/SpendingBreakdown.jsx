import React, { useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import { useFinance } from "../context/FinanceContext";

export const SpendingBreakdown = () => {
  const { transactions } = useFinance();

  // Prepare data
  const chartData = useMemo(() => {
    const map = {};

    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });

    return Object.entries(map)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [transactions]);

  // Total expense (for center)
  const total = chartData.reduce((sum, item) => sum + item.value, 0);

  // Theme-friendly colors
  const COLORS = [
    "hsl(var(--primary))",
    "hsl(var(--accent))",
    "hsl(var(--chart-1))",
    "hsl(var(--chart-2))",
    "hsl(var(--chart-3))",
    "hsl(var(--chart-4))",
  ];

  return (
    <div
      className="rounded-xl border p-5 sm:p-6 shadow-sm"
      style={{
        backgroundColor: "hsl(var(--card))",
        borderColor: "hsl(var(--border))",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg sm:text-xl font-semibold">
          Spending Breakdown
        </h3>

        <span className="text-xs sm:text-sm text-muted-foreground">
          Top Categories
        </span>
      </div>

      {chartData.length > 0 ? (
        <div className="relative w-full h-[280px] sm:h-[320px]">
          
          {/* Chart */}
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={70}   // donut style
                outerRadius={100}
                paddingAngle={3}
                stroke="hsl(var(--background))"
                strokeWidth={2}
              >
                {chartData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              {/* Tooltip */}
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
                formatter={(value) =>
                  `₹${value.toLocaleString()}`
                }
              />

              {/* Legend */}
              <Legend
                verticalAlign="bottom"
                iconType="circle"
                wrapperStyle={{
                  fontSize: "12px",
                  marginTop: "10px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Center Content (Premium Touch) */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-xs text-muted-foreground">
              Total
            </span>
            <span className="text-lg sm:text-xl font-semibold">
              ₹{total.toLocaleString()}
            </span>
          </div>
        </div>
      ) : (
        <div className="h-[280px] flex items-center justify-center text-sm text-muted-foreground">
          No expense data available
        </div>
      )}
    </div>
  );
};