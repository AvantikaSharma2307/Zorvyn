import "./App.css";
import { FinanceProvider } from "./context/FinanceContext";
import { Header } from "./components/Header";
import { SummaryCards } from "./components/SummaryCards";
import { BalanceTrendChart } from "./components/BalanceTrendChart";
import { SpendingBreakdown } from "./components/SpendingBreakdown";
import { InsightsPanel } from "./components/InsightsPanel";
import { TransactionsTable } from "./components/TransactionsTable";

function App() {
  return (
    <FinanceProvider>
      <div className="min-h-screen bg-background w-full overflow-x-hidden">
        
        <Header />

        {/* MAIN CONTAINER */}
        <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-6">

          <SummaryCards />

          {/* CHART SECTION */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="lg:col-span-2 min-w-0">
              <BalanceTrendChart />
            </div>

            <div className="min-w-0">
              <SpendingBreakdown />
            </div>
          </div>

          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="lg:col-span-2 min-w-0">
              <TransactionsTable />
            </div>

            <div className="min-w-0">
              <InsightsPanel />
            </div>
          </div>

        </main>
      </div>
    </FinanceProvider>
  );
}

export default App;