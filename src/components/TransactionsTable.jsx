"use client";

import React, { useState } from "react";
import { Search, Plus, Edit2, Trash2, ArrowUpDown } from "lucide-react";
import { useFinance } from "../context/FinanceContext";
import { TransactionModal } from "./TransactionalModal";

// ✅ shadcn select
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "./ui/select";

export const TransactionsTable = () => {
  const {
    filteredTransactions,
    userRole,
    filters,
    setFilters,
    deleteTransaction,
  } = useFinance();

  const [sortBy, setSortBy] = useState("date");
  const [order, setOrder] = useState("desc");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  // categories
  const categoryList = [
    ...new Set(filteredTransactions.map((item) => item.category)),
  ].sort();

  // sorting
  const handleSort = (field) => {
    if (sortBy === field) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setOrder("asc");
    }
  };

  const sortedData = [...filteredTransactions].sort((a, b) => {
    let valueA = a[sortBy];
    let valueB = b[sortBy];

    if (sortBy === "date") {
      valueA = new Date(valueA);
      valueB = new Date(valueB);
    }

    if (sortBy === "amount") {
      return order === "asc" ? valueA - valueB : valueB - valueA;
    }

    return order === "asc"
      ? String(valueA).localeCompare(String(valueB))
      : String(valueB).localeCompare(String(valueA));
  });

  const openAddModal = () => {
    setSelectedTransaction(null);
    setIsModalOpen(true);
  };

  const openEditModal = (transaction) => {
    setSelectedTransaction(transaction);
    setIsModalOpen(true);
  };

  return (
    <div
      className="p-4 sm:p-6 rounded-xl shadow-sm w-full max-w-full overflow-hidden"
      style={{
        backgroundColor: "hsl(var(--card))",
        border: "1px solid hsl(var(--border))",
      }}
    >
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h3 className="text-lg sm:text-xl font-semibold">Transactions</h3>

        {userRole === "admin" && (
          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-white text-sm sm:text-base"
            style={{ backgroundColor: "hsl(var(--primary))" }}
          >
            <Plus className="w-4 h-4" />
            Add Transaction
          </button>
        )}
      </div>

      {/* FILTERS */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">

        {/* Search */}
        <div className="flex-1 relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
            style={{ color: "hsl(var(--muted-foreground))" }}
          />
          <input
            type="text"
            placeholder="Search transactions..."
            value={filters.search}
            onChange={(e) =>
              setFilters({ ...filters, search: e.target.value })
            }
            className="w-full pl-10 pr-3 py-2 rounded-lg border outline-none text-sm"
            style={{
              borderColor: "hsl(var(--border))",
              backgroundColor: "hsl(var(--card))",
              color: "hsl(var(--foreground))",
            }}
          />
        </div>

        {/* ✅ TYPE FILTER */}
        <Select
          value={filters.type}
          onValueChange={(val) =>
            setFilters({ ...filters, type: val })
          }
        >
          <SelectTrigger
            className="w-full sm:w-[160px]"
            style={{
              backgroundColor: "hsl(var(--card))",
              color: "hsl(var(--foreground))",
              borderColor: "hsl(var(--border))",
            }}
          >
            <SelectValue placeholder="All Types" />
          </SelectTrigger>

          <SelectContent
  position="popper"
  sideOffset={6}
  align="start"
  className="z-[9999] max-h-60 overflow-y-auto rounded-md border shadow-md"
  style={{
    backgroundColor: "hsl(var(--card))",
    borderColor: "hsl(var(--border))",
    color: "hsl(var(--foreground))",
  }}
>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="income">Income</SelectItem>
            <SelectItem value="expense">Expense</SelectItem>
          </SelectContent>
        </Select>

        {/* ✅ CATEGORY FILTER */}
        <Select
          value={filters.category}
          onValueChange={(val) =>
            setFilters({ ...filters, category: val })
          }
        >
          <SelectTrigger
            className="w-full sm:w-[180px]"
            style={{
              backgroundColor: "hsl(var(--card))",
              color: "hsl(var(--foreground))",
              borderColor: "hsl(var(--border))",
            }}
          >
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>

          <SelectContent
            position="popper"
            sideOffset={6}
            align="start"
            className="z-[9999] max-h-60 overflow-y-auto"
            style={{
              backgroundColor: "hsl(var(--card))",
              borderColor: "hsl(var(--border))",
              color: "hsl(var(--foreground))",
            }}
          >
            <SelectItem value="all">All Categories</SelectItem>

            {categoryList.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* TABLE */}
      <div
        className="rounded-lg border overflow-x-auto"
        style={{ borderColor: "hsl(var(--border))" }}
      >
        <table className="w-full text-sm table-auto">
          <thead>
            <tr>
              {["date", "description", "category", "type", "amount"].map(
                (col) => (
                  <th
                    key={col}
                    className="px-4 py-3 text-left text-xs uppercase tracking-wide whitespace-nowrap"
                  >
                    <button
                      onClick={() => handleSort(col)}
                      className="flex items-center gap-1 opacity-70 hover:opacity-100"
                    >
                      {col}
                      <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                )
              )}
              {userRole === "admin" && (
                <th className="px-4 py-3 text-right text-xs whitespace-nowrap">
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody>
            {sortedData.length > 0 ? (
              sortedData.map((item) => (
                <tr
                  key={item.id}
                  className="border-t"
                  style={{ borderColor: "hsl(var(--border))" }}
                >
                  <td className="px-4 py-3 whitespace-nowrap">
                    {new Date(item.date).toLocaleDateString()}
                  </td>

                  <td className="px-4 py-3 break-words max-w-[160px] font-medium">
                    {item.description}
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className="px-2 py-1 text-xs rounded-full"
                      style={{
                        backgroundColor: "hsl(var(--muted))",
                        color: "hsl(var(--foreground))",
                      }}
                    >
                      {item.category}
                    </span>
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className="px-2 py-1 text-xs rounded-full"
                      style={{
                        backgroundColor:
                          item.type === "income"
                            ? "hsl(var(--primary)/0.15)"
                            : "hsl(var(--destructive)/0.15)",
                        color:
                          item.type === "income"
                            ? "hsl(var(--primary))"
                            : "hsl(var(--destructive))",
                      }}
                    >
                      {item.type}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-right font-semibold whitespace-nowrap">
                    <span
                      style={{
                        color:
                          item.type === "income"
                            ? "hsl(var(--primary))"
                            : "hsl(var(--destructive))",
                      }}
                    >
                      {item.type === "income" ? "+" : "-"}₹{item.amount}
                    </span>
                  </td>

                  {userRole === "admin" && (
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => openEditModal(item)}>
                          <Edit2 className="w-4 h-4 hover:scale-110 transition" />
                        </button>

                        <button onClick={() => deleteTransaction(item.id)}>
                          <Trash2 className="w-4 h-4 text-red-500 hover:scale-110 transition" />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center py-10 text-sm">
                  No transactions found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedTransaction(null);
        }}
        transaction={selectedTransaction}
      />
    </div>
  );
};