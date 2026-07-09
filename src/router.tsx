import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import { HomePage } from "./pages/HomePage"; // eager: e la landing, deve essere istantanea

// ============================================================================
// ROUTING (React Router) con CODE-SPLITTING
// ----------------------------------------------------------------------------
// Le pagine "pesanti" (grafici Recharts, mappe Leaflet) sono caricate solo
// quando l'utente ci naviga (React.lazy). Cosi la home si apre subito e le
// librerie grandi non gravano sul primo caricamento.
// I nostri componenti usano export "con nome": li adattiamo al default che
// React.lazy si aspetta.
// ============================================================================
const ServicesPage = lazy(() =>
  import("./features/services/ServicesPage").then((m) => ({ default: m.ServicesPage }))
);
const ServiceDetail = lazy(() =>
  import("./features/services/ServiceDetail").then((m) => ({ default: m.ServiceDetail }))
);
const EventsPage = lazy(() =>
  import("./features/events/EventsPage").then((m) => ({ default: m.EventsPage }))
);
const EventDetail = lazy(() =>
  import("./features/events/EventDetail").then((m) => ({ default: m.EventDetail }))
);
const TransparencyPage = lazy(() =>
  import("./features/transparency/TransparencyPage").then((m) => ({ default: m.TransparencyPage }))
);
const NotFound = lazy(() => import("./pages/NotFound").then((m) => ({ default: m.NotFound })));

// App e il "guscio" comune (header/footer/nav). Le rotte figlie sono le pagine.
export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <App />, // il guscio resta; le pagine gestiscono i propri errori
    children: [
      { index: true, element: <HomePage /> },

      // Servizi e orari
      { path: "servizi", element: <ServicesPage /> },
      { path: "servizi/:id", element: <ServiceDetail /> },

      // Avvisi ed eventi
      { path: "eventi", element: <EventsPage /> },
      { path: "eventi/:id", element: <EventDetail /> },

      // Trasparenza
      { path: "trasparenza", element: <TransparencyPage /> },

      // 404
      { path: "*", element: <NotFound /> },
    ],
  },
], {
  // Allinea le rotte al percorso base di Vite ("/" in locale,
  // "/flero-verifica/" su GitHub Pages).
  basename: import.meta.env.BASE_URL,
});
