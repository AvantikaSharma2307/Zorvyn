import React from "react";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { useFinance } from "../context/FinanceContext";

export const SummaryCards = () => {
  const { summary } = useFinance();

  const cards = [
    {
      title: "Total Balance",
      value: summary.balance,
      icon: Wallet,
      testId: "balance-card",
    },
    {
      title: "Total Income",
      value: summary.totalIncome,
      icon: TrendingUp,
      testId: "income-card",
    },
    {
      title: "Total Expenses",
      value: summary.totalExpenses,
      icon: TrendingDown,
      testId: "expenses-card",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            data-testid={card.testId}
            className="border rounded-lg p-4 sm:p-5 lg:p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md min-w-0"
            style={{
              backgroundColor: "hsl(var(--card))",
              borderColor: "hsl(var(--border))",
            }}
          >
            {/* TOP ROW */}
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <span
                className="text-[10px] sm:text-xs uppercase font-medium truncate"
                style={{ color: "hsl(var(--muted-foreground))" }}
              >
                {card.title}
              </span>

              <Icon
                className="w-4 h-4 sm:w-5 sm:h-5 shrink-0"
                style={{ color: "hsl(var(--primary))" }}
              />
            </div>

            {/* VALUE */}
            <p className="text-xl sm:text-2xl lg:text-3xl font-semibold tracking-tight truncate">
              ₹
              {card.value.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
          </div>
        );
      })}
    </div>
  );
};