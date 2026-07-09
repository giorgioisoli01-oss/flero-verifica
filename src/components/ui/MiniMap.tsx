import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

// --- Fix icone marker con i bundler (Vite) ----------------------------------
// Leaflet, di default, cerca le immagini dei marker con percorsi relativi che
// si rompono dopo il build. Le importiamo esplicitamente e le registriamo.
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

interface MiniMapProps {
  lat: number;
  lng: number;
  // Nome del luogo, mostrato nel popup e usato come etichetta accessibile.
  etichetta: string;
  zoom?: number;
  className?: string;
}

// URL universale che apre le indicazioni stradali nell'app mappe del dispositivo.
export function mapsDirectionsUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

// Mini-mappa interattiva (OpenStreetMap) con un segnaposto sul luogo.
export function MiniMap({ lat, lng, etichetta, zoom = 15, className = "h-52" }: MiniMapProps) {
  return (
    <div className={`overflow-hidden rounded-xl border border-slate-200 ${className}`}>
      <MapContainer
        center={[lat, lng]}
        zoom={zoom}
        scrollWheelZoom={false}
        // Etichetta accessibile del riquadro mappa
        aria-label={`Mappa: ${etichetta}`}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          // Attribuzione obbligatoria per l'uso di OpenStreetMap
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[lat, lng]}>
          <Popup>{etichetta}</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
