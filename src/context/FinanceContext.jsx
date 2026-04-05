import React, { createContext, useContext, useState, useEffect } from 'react';

const FinanceContext = createContext();

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within FinanceProvider');
  }
  return context;
};

const generateMockTransactions = () => {
  const categories = [
    'Food & Dining',
    'Transportation',
    'Shopping',
    'Entertainment',
    'Utilities',
    'Healthcare',
    'Salary',
    'Freelance',
    'Investment',
  ];

  const transactions = [];

  for (let i = 0; i < 50; i++) {
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 90));

    const isIncome = Math.random() > 0.7;

    const category = isIncome
      ? categories[Math.floor(Math.random() * 3) + 6]
      : categories[Math.floor(Math.random() * 6)];

    transactions.push({
      id: `txn-${i + 1}`,
      date: date.toISOString().split('T')[0],
      amount: isIncome
        ? Math.floor(Math.random() * 5000) + 1000
        : Math.floor(Math.random() * 500) + 10,
      category,
      type: isIncome ? 'income' : 'expense',
      description: isIncome
        ? `${category} payment`
        : `${category} expense`,
    });
  }

  return transactions.sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );
};

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(generateMockTransactions());
  const [userRole, setUserRole] = useState('admin');


  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  const [filters, setFilters] = useState({
    search: '',
    type: 'all',
    category: 'all',
    dateRange: { from: null, to: null },
  });

  
  useEffect(() => {
    const root = document.documentElement;

    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: `txn-${Date.now()}`,
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedData } : t))
    );
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleRole = () => {
    setUserRole((prev) => (prev === 'admin' ? 'viewer' : 'admin'));
  };

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch =
      t.description.toLowerCase().includes(filters.search.toLowerCase()) ||
      t.category.toLowerCase().includes(filters.search.toLowerCase());

    const matchesType =
      filters.type === 'all' || t.type === filters.type;

    const matchesCategory =
      filters.category === 'all' || t.category === filters.category;

    let matchesDate = true;
    if (filters.dateRange.from && filters.dateRange.to) {
      const transactionDate = new Date(t.date);
      matchesDate =
        transactionDate >= filters.dateRange.from &&
        transactionDate <= filters.dateRange.to;
    }

    return (
      matchesSearch &&
      matchesType &&
      matchesCategory &&
      matchesDate
    );
  });

  const summary = {
    totalIncome: transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0),

    totalExpenses: transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0),
  };

  summary.balance = summary.totalIncome - summary.totalExpenses;

  const value = {
    transactions,
    filteredTransactions,
    userRole,
    darkMode,
    filters,
    summary,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    toggleRole,
    toggleDarkMode,
    setFilters,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
};