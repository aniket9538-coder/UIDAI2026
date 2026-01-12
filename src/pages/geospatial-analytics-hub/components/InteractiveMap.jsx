import React, { useState, useEffect, useRef } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  CircleMarker,
  useMapEvents
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

/* ---------------- LEAFLET ICON FIX (UNCHANGED) ---------------- */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

/* ---------------- 🔹 LEGEND ITEM (FIXED POSITION) ---------------- */
const LegendItem = ({ color, label }) => (
  <div className="flex items-center gap-2">
    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
    <span>{label}</span>
  </div>
);

/* ---------------- STRESS MARKER LOGIC (UNCHANGED) ---------------- */
const createCustomIcon = (status, size = 24) => {
  const colors = {
    'very-high': '#DC2626',
    'high': '#F97316',
    'moderate': '#FACC15',
    'low': '#22C55E',
    'default': '#6B7280'
  };

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        width:${size}px;
        height:${size}px;
        background:${colors[status] || colors.default};
        border:3px solid white;
        border-radius:50%;
        box-shadow:0 2px 8px rgba(0,0,0,.3)">
      </div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2]
  });
};

const getStressStatus = (value) => {
  if (value >= 71) return 'very-high';
  if (value >= 41) return 'high';
  if (value >= 21) return 'moderate';
  return 'low';
};

/* ---------------- 🔥 ENROLLMENT DENSITY LOGIC ---------------- */
const getDensityColor = (value) => {
  if (value > 700) return "#7f1d1d";
  if (value > 500) return "#ef4444";
  if (value > 300) return "#f59e0b";
  return "#10b981";
};

const getDensityRadius = (value) =>
  Math.min(18, Math.max(6, value / 50));

/* ---------------- ZOOM HANDLER ---------------- */
const ZoomHandler = ({ onZoomChange }) => {
  useMapEvents({
    zoomend: (e) => onZoomChange(e.target.getZoom())
  });
  return null;
};

const InteractiveMap = ({
  activeLayer,
  onDistrictClick,
  selectedDistrict,
  stressData = [],
  enrollmentDensityData = []
}) => {

  const mapRef = useRef(null);
  const [currentZoom, setCurrentZoom] = useState(5);

  useEffect(() => {
    if (!selectedDistrict || !mapRef.current) return;
    if (!selectedDistrict.lat || !selectedDistrict.lng) return;

    mapRef.current.flyTo(
      [selectedDistrict.lat, selectedDistrict.lng],
      8,
      { duration: 1.5 }
    );
  }, [selectedDistrict]);

  return (
    <div className="relative bg-card rounded-lg border border-border overflow-hidden">

      {/* 🔹 MAP HEADER */}
      <div className="absolute top-4 left-4 z-[1000] bg-card px-4 py-2 rounded shadow">
        <span className="text-xs font-semibold">
          {activeLayer === 'stress' && 'Stress Index'}
          {activeLayer === 'enrollment' && 'Enrollment Density'}
        </span>
        <div className="text-xs text-muted-foreground">
          Zoom: {currentZoom}
        </div>
      </div>

      {/* 🔥 LEGEND (ALL LAYERS) */}
      <div className="absolute top-4 right-4 z-[1000] bg-white rounded-lg shadow-lg p-3 text-xs space-y-2">
        {activeLayer === 'enrollment' && (
          <>
            <div className="font-semibold text-sm mb-1">Enrollment Density</div>
            <LegendItem color="#10b981" label="Low" />
            <LegendItem color="#f59e0b" label="Medium" />
            <LegendItem color="#ef4444" label="High" />
            <LegendItem color="#7f1d1d" label="Very High" />
          </>
        )}

        {activeLayer === 'stress' && (
          <>
            <div className="font-semibold text-sm mb-1">Stress Index</div>
            <LegendItem color="#22c55e" label="Low Stress" />
            <LegendItem color="#facc15" label="Moderate Stress" />
            <LegendItem color="#dc2626" label="High Stress" />
          </>
        )}
      </div>

      {/* 🔹 MAP */}
      <div className="h-[600px]">
        <MapContainer
          center={[20.5937, 78.9629]}
          zoom={5}
          className="h-full w-full"
          whenCreated={(map) => (mapRef.current = map)}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <ZoomHandler onZoomChange={setCurrentZoom} />

          {activeLayer === 'stress' &&
            stressData.map((d, idx) => (
              <Marker
                key={idx}
                position={[d.lat, d.lng]}
                icon={createCustomIcon(getStressStatus(d.stress_index), 26)}
                eventHandlers={{ click: () => onDistrictClick(d) }}
              >
                <Popup>
                  <b>{d.district}</b><br />
                  {d.state}<br />
                  Stress Index: {d.stress_index}
                </Popup>
              </Marker>
            ))}

          {activeLayer === 'enrollment' &&
            enrollmentDensityData
              .filter(d => d.lat && d.lng)
              .map((d, idx) => (
                <CircleMarker
                  key={idx}
                  center={[d.lat, d.lng]}
                  radius={getDensityRadius(d.enrollment_density_index)}
                  color={getDensityColor(d.enrollment_density_index)}
                  fillColor={getDensityColor(d.enrollment_density_index)}
                  fillOpacity={0.75}
                  eventHandlers={{ click: () => onDistrictClick(d) }}
                >
                  <Popup>
                    <b>{d.district}</b><br />
                    {d.state}<br />
                    Enrollment Density: {d.enrollment_density_index}
                  </Popup>
                </CircleMarker>
              ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default InteractiveMap;
