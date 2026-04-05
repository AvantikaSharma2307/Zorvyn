"use client";

import React, { useState, useEffect } from "react";
import { X, ChevronDown } from "lucide-react";
import { useFinance } from "../context/FinanceContext";
import * as Select from "@radix-ui/react-select";

export const TransactionModal = ({ isOpen, onClose, transaction }) => {
  const { addTransaction, updateTransaction } = useFinance();

  const [formData, setFormData] = useState({
    date: "",
    description: "",
    category: "",
    type: "",
    amount: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (transaction) {
      setFormData(transaction);
    } else {
      setFormData({
        date: new Date().toISOString().split("T")[0],
        description: "",
        category: "",
        type: "",
        amount: "",
      });
    }
    setErrors({});
  }, [transaction, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.type) newErrors.type = "Type is required";
    if (!formData.category) newErrors.category = "Category is required";
    if (!formData.amount || isNaN(formData.amount))
      newErrors.amount = "Valid amount required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const data = {
      ...formData,
      amount: parseFloat(formData.amount),
    };

    if (transaction) {
      updateTransaction(transaction.id, data);
    } else {
      addTransaction(data);
    }

    onClose();
  };

  if (!isOpen) return null;

  const categories = {
    expense: [
      "Food & Dining",
      "Transportation",
      "Shopping",
      "Entertainment",
      "Utilities",
      "Healthcare",
    ],
    income: ["Salary", "Freelance", "Investment", "Other Income"],
  };

  
  const CustomSelect = ({ value, onChange, options, placeholder, error }) => (
    <div>
      <Select.Root value={value} onValueChange={onChange}>
        <Select.Trigger
          className="w-full border rounded-md px-3 py-2 text-sm flex items-center justify-between"
          style={{
            backgroundColor: "hsl(var(--card))",
            borderColor: error
              ? "red"
              : "hsl(var(--border))",
            color: "hsl(var(--foreground))",
          }}
        >
          <Select.Value placeholder={placeholder} />

          <Select.Icon>
            <ChevronDown className="w-4 h-4 opacity-60" />
          </Select.Icon>
        </Select.Trigger>

        <Select.Portal>
          <Select.Content
            position="popper"
            sideOffset={6}
            className="z-[9999] rounded-md border shadow-lg"
            style={{
              backgroundColor: "hsl(var(--card))",
              borderColor: "hsl(var(--border))",
              color: "hsl(var(--foreground))",
            }}
          >
            <Select.Viewport className="p-1 max-h-60 overflow-y-auto">
              {options.map((opt) => (
                <Select.Item
                  key={opt}
                  value={opt}
                  className="px-3 py-2 text-sm rounded cursor-pointer outline-none data-[highlighted]:bg-[hsl(var(--muted))]"
                >
                  <Select.ItemText>{opt}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>

    
      {error && (
        <p className="text-red-500 text-xs mt-1">{error}</p>
      )}
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div
        className="w-full max-w-md p-5 sm:p-6 rounded-md border"
        style={{
          backgroundColor: "hsl(var(--card))",
          borderColor: "hsl(var(--border))",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl sm:text-2xl font-semibold">
            {transaction ? "Edit Transaction" : "Add Transaction"}
          </h2>

          <button onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Date */}
          <div>
            <label className="block text-sm mb-1">Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
              className="w-full border rounded-md px-3 py-2 text-sm"
              required
            />
          </div>

      
          <div>
            <label className="block text-sm mb-1">Type</label>
            <CustomSelect
              value={formData.type}
              onChange={(val) =>
                setFormData({
                  ...formData,
                  type: val,
                  category: "",
                })
              }
              options={["expense", "income"]}
              placeholder="Select type"
              error={errors.type}
            />
          </div>

    
          <div>
            <label className="block text-sm mb-1">Category</label>
            <CustomSelect
              value={formData.category}
              onChange={(val) =>
                setFormData({ ...formData, category: val })
              }
              options={
                formData.type ? categories[formData.type] : []
              }
              placeholder={
                formData.type
                  ? "Select category"
                  : "Select type first"
              }
              error={errors.category}
            />
          </div>

        
          <div>
            <label className="block text-sm mb-1">Description</label>
            <input
              value={formData.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  description: e.target.value,
                })
              }
              className="w-full border rounded-md px-3 py-2 text-sm"
              placeholder="Enter description"
              required
            />
          </div>

        
          <div>
            <label className="block text-sm mb-1">Amount (₹)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={formData.amount}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  amount: e.target.value,
                })
              }
              className="w-full border rounded-md px-3 py-2 text-sm"
              placeholder="0.00"
            />
            {errors.amount && (
              <p className="text-red-500 text-xs mt-1">
                {errors.amount}
              </p>
            )}
          </div>

          
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:flex-1 border rounded-md py-2 text-sm"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={
                !formData.type ||
                !formData.category ||
                !formData.amount
              }
              className="w-full sm:flex-1 py-2 rounded-md text-white text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: "hsl(var(--primary))" }}
            >
              {transaction ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};