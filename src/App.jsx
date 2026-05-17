import { AppShell } from "./components/AppShell.jsx";
import { ChatPanel } from "./components/ChatPanel.jsx";
import { DashboardHeader } from "./components/DashboardHeader.jsx";
import { KpiGrid } from "./components/KpiGrid.jsx";
import { MarketSignalPanel } from "./components/MarketSignalPanel.jsx";
import { ProductComparisonTable } from "./components/ProductComparisonTable.jsx";
import { ProductSpotlight } from "./components/ProductSpotlight.jsx";
import { ReviewSignalList } from "./components/ReviewSignalList.jsx";

function App() {
  return (
    <AppShell chatPanel={<ChatPanel />}>
      <DashboardHeader />

      <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.8fr)]">
        <div className="min-w-0 space-y-4">
          <KpiGrid />
          <ProductComparisonTable />
        </div>

        <div className="min-w-0 space-y-4">
          <ProductSpotlight />
          <ReviewSignalList />
        </div>
      </div>

      <MarketSignalPanel />
    </AppShell>
  );
}

export default App;
