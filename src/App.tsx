import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./components/layout/Header";
import { BottomNav } from "./components/layout/BottomNav";
import { DemoBanner } from "./components/layout/DemoBanner";
import { Footer } from "./components/layout/Footer";
import { Loading } from "./components/ui/StateViews";

// Riporta lo scroll in cima ad ogni cambio di pagina (comportamento atteso).
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Struttura comune a tutte le pagine: header, contenuto, footer, nav mobile.
export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <DemoBanner />
      <Header />

      {/* pb-20 su mobile lascia spazio alla barra di navigazione in basso */}
      <main id="contenuto-principale" className="flex-1 pb-20 sm:pb-0">
        {/* Suspense: mostra un segnaposto mentre una pagina "lazy" si carica */}
        <Suspense
          fallback={
            <div className="container-app py-6">
              <Loading />
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
