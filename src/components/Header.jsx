import React from "react";
import { Moon, Sun, UserCircle, Download } from "lucide-react";
import { useFinance } from "../context/FinanceContext";

export const Header = () => {
  const { userRole, toggleRole, darkMode, toggleDarkMode, transactions } =
    useFinance();

  const exportToCSV = () => {
    const headers = ["Date", "Description", "Category", "Type", "Amount"];
    const rows = transactions.map((t) => [
      t.date,
      t.description,
      t.category,
      t.type,
      t.amount,
    ]);

    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `transactions-${new Date()
      .toISOString()
      .split("T")[0]}.csv`;
    link.click();
  };

  const exportToJSON = () => {
    const blob = new Blob([JSON.stringify(transactions, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `transactions-${new Date()
      .toISOString()
      .split("T")[0]}.json`;
    link.click();
  };

  return (
    <header
      className="w-full border-b px-4 py-4"
      style={{
        backgroundColor: "hsl(var(--card))",
        borderColor: "hsl(var(--border))",
      }}
    >
      {/* MAIN CONTAINER */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        {/* LEFT (Logo + Title) */}
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: "hsl(var(--primary))" }}
          >
            <span
              className="text-lg font-semibold"
              style={{ color: "hsl(var(--primary-foreground))" }}
            >
              F
            </span>
          </div>

          <h1 className="text-lg sm:text-xl font-semibold">
            Finance Dashboard
          </h1>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">

          {/* ROW 1 (Mobile) → Role */}
          <div className="flex items-center gap-2">
            <UserCircle className="w-4 h-4 text-muted-foreground" />

            <span className="text-sm">Role:</span>

            <button
              onClick={toggleRole}
              className="w-10 h-5 flex items-center rounded-full p-1"
              style={{
                backgroundColor:
                  userRole === "admin"
                    ? "hsl(var(--primary))"
                    : "hsl(var(--border))",
              }}
            >
              <div
                className="w-4 h-4 bg-white rounded-full transition"
                style={{
                  transform:
                    userRole === "admin"
                      ? "translateX(16px)"
                      : "translateX(0)",
                }}
              />
            </button>

            <span className="text-sm font-medium">
              {userRole === "admin" ? "Admin" : "Viewer"}
            </span>
          </div>

          {/* ROW 2 (Mobile) → Export */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={exportToCSV}
              className="px-3 py-1 border rounded-md text-sm flex items-center gap-1"
              style={{ borderColor: "hsl(var(--border))" }}
            >
              <Download className="w-4 h-4" />
              CSV
            </button>

            <button
              onClick={exportToJSON}
              className="px-3 py-1 border rounded-md text-sm flex items-center gap-1"
              style={{ borderColor: "hsl(var(--border))" }}
            >
              <Download className="w-4 h-4" />
              JSON
            </button>
          </div>

          {/* DARK MODE (always right side) */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-md border self-start lg:self-auto"
            style={{ borderColor: "hsl(var(--border))" }}
          >
            {darkMode ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};