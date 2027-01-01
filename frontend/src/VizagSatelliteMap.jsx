import { useEffect, useRef, useState } from "react";
import L from "leaflet";

// Real GPS coordinates for Visakhapatnam bus stops
const STOP_COORDS = {
  "RTC Complex": [17.7219, 83.3075],
  "Jagadamba": [17.7113, 83.3016],
  "Collector Office": [17.7098, 83.3088],
  "RK Beach": [17.7143, 83.3236],
  "MVP Colony": [17.7445, 83.3328],
  "Rushikonda": [17.7825, 83.3853],
  "Bheemili": [17.8904, 83.4550],
  "NAD Junction": [17.7438, 83.2355],
  "BHPV": [17.7034, 83.2081],
  "Gajuwaka": [17.6868, 83.2185],
  "Maddilapalem": [17.7376, 83.3183],
  "Gopalapatnam": [17.7523, 83.2197],
  "Simhachalam": [17.7664, 83.2505],
  "Dwaraka Nagar": [17.7285, 83.3041],
  "Endada": [17.7755, 83.3568],
  "Tenneti Park": [17.7478, 83.3510],
  "Madhurawada": [17.8185, 83.3563],
  "Kurmannapalem": [17.6852, 83.1642],
  "Lankelapalem": [17.6844, 83.1095],
  "Aganampudi": [17.6848, 83.1337],
  "Anakapalle": [17.6913, 83.0039],
  "Vizag Station": [17.7215, 83.2896],
  "Kancharapalem": [17.7330, 83.2712],
  "Pendurthi": [17.8260, 83.2069],
};

function getCoords(stopName) {
  return STOP_COORDS[stopName] || [17.7219, 83.3075]; // default: RTC Complex
}

export default function VizagSatelliteMap({ stops, busStopIndex, routeNumber }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const layerGroupRef = useRef(null);
  const tileLayerRef = useRef(null);
  const [mapMode, setMapMode] = useState("satellite"); // "satellite" | "street"

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [17.7219, 83.3075],
      zoom: 13,
      zoomControl: true,
    });

    tileLayerRef.current = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: "Tiles © Esri",
        maxZoom: 19,
      }
    ).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current || !tileLayerRef.current) return;
    const url =
      mapMode === "satellite"
        ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
        : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
    tileLayerRef.current.setUrl(url);
  }, [mapMode]);

  useEffect(() => {
    if (!mapInstanceRef.current || !layerGroupRef.current || !stops.length) return;

    const group = layerGroupRef.current;
    group.clearLayers();

    const latLngs = stops.map((s) => getCoords(s));

    L.polyline(latLngs, {
      color: "#10b981",
      weight: 4,
      opacity: 0.9,
      dashArray: "6, 6",
    }).addTo(group);

    stops.forEach((stop, idx) => {
      const coord = latLngs[idx];
      L.circleMarker(coord, {
        radius: 6,
        color: "#ffffff",
        weight: 2,
        fillColor: idx <= busStopIndex ? "#10b981" : "#64748b",
        fillOpacity: 1,
      })
        .bindPopup(`<strong>${stop}</strong><br/>Route ${routeNumber}`)
        .addTo(group);
    });

    const busCoord = latLngs[Math.min(busStopIndex, latLngs.length - 1)];
    const busIcon = L.divIcon({
      className: "custom-bus-icon",
      html: `<div style="background:#059669;color:#fff;border:2px solid #fff;border-radius:999px;padding:3px 7px;font-size:11px;font-weight:700;box-shadow:0 2px 8px rgba(0,0,0,0.45);white-space:nowrap;">🚌 ${routeNumber}</div>`,
      iconSize: [52, 24],
      iconAnchor: [26, 12],
    });
    L.marker(busCoord, { icon: busIcon })
      .bindPopup(`<strong>Live Bus ${routeNumber}</strong><br/>At ${stops[busStopIndex]}`)
      .addTo(group);

    if (latLngs.length >= 2) {
      mapInstanceRef.current.fitBounds(L.latLngBounds(latLngs), { padding: [28, 28] });
    }
  }, [stops, busStopIndex, routeNumber]);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
      <div className="absolute top-2.5 right-2.5 z-[400] bg-white/95 backdrop-blur border border-slate-200 rounded-lg p-0.5 flex text-[11px] shadow">
        <button
          onClick={() => setMapMode("satellite")}
          className={`px-2.5 py-1 rounded-md font-semibold transition ${
            mapMode === "satellite"
              ? "bg-emerald-600 text-white"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Satellite
        </button>
        <button
          onClick={() => setMapMode("street")}
          className={`px-2.5 py-1 rounded-md font-semibold transition ${
            mapMode === "street"
              ? "bg-emerald-600 text-white"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Street
        </button>
      </div>

      <div ref={mapContainerRef} className="w-full h-56 z-0" />
    </div>
  );
}