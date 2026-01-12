import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import LayerControl from './components/LayerControl';
import TemporalFilter from './components/TemporalFilter';
import DemographicFilter from './components/DemographicFilter';
import InteractiveMap from './components/InteractiveMap';
import MapLegend from './components/MapLegend';
import ComparativeAnalysisTable from './components/ComparativeAnalysisTable';
import EnrollmentCenterDetails from './components/EnrollmentCenterDetails';

const GeospatialAnalyticsHub = () => {

  /* ---------------- STATES (UNCHANGED LOGIC) ---------------- */

  const [activeLayer, setActiveLayer] = useState('stress'); // default safe
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [showCenterDetails, setShowCenterDetails] = useState(false);

  const [selectedPeriod, setSelectedPeriod] = useState({
    fiscalYear: 'FY2025-26',
    quarter: 'Q4',
    month: 'Jan2026'
  });

  const [customRange, setCustomRange] = useState({
    start: '2026-01-01',
    end: '2026-01-06'
  });

  const [selectedDemographics, setSelectedDemographics] = useState({
    ageGroups: [],
    gender: [],
    locationType: []
  });

  const [legendData, setLegendData] = useState(null);
  // 🔥 ENROLLMENT DENSITY STATE FILTER (NEW)
const [selectedStates, setSelectedStates] = useState([
  'Maharashtra',
  'Bihar',
  'Karnataka',
  'Uttar Pradesh',
  'West Bengal'
]);

// 🔥 ENROLLMENT DATA (API READY)
const [enrollmentDensityData, setEnrollmentDensityData] = useState([]);


  // Stress Index
  const [stressData, setStressData] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ---------------- EFFECTS ---------------- */

  useEffect(() => {
    document.title = 'Geospatial Analytics Hub | Aadhaar Intelligence';
  }, []);

  useEffect(() => {
    const fetchStressData = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://127.0.0.1:8000/stress/district');
        const data = await response.json();
        setStressData(data);
      } catch (error) {
        console.error('Stress API Error:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStressData();
  }, []);

  useEffect(() => {
  const fetchEnrollmentDensity = async () => {
    try {
      const res = await fetch(
        'http://127.0.0.1:8000/geo/enrollment-density'
      );
      const data = await res.json();
      setEnrollmentDensityData(data);
    } catch (err) {
      console.error('Enrollment Density API error:', err);
    }
  };

  fetchEnrollmentDensity();
}, []);

  /* ---------------- HANDLERS ---------------- */

  const handleLayerChange = (layerId) => {
    setActiveLayer(layerId);
    setLegendData(null);
    setSelectedDistrict(null);
  };

  const handleDistrictClick = (district) => {
    setSelectedDistrict(district);
    if (!district) {
      setLegendData(null);
      return;
    }

    setLegendData({
      label: activeLayer === 'stress' ? 'Stress Index' : 'Value',
      value: district.value
    });
  };

  const handleDistrictSelect = (district) => {
    setSelectedDistrict(district);
    setShowCenterDetails(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
// 🔥 STEP-5: FILTER ENROLLMENT DATA BY SELECTED STATES
const filteredEnrollmentDensityData = enrollmentDensityData.filter(
  (item) => selectedStates.includes(item.state)
);

  const toggleState = (state) => {
  setSelectedStates((prev) =>
    prev.includes(state)
      ? prev.filter((s) => s !== state)
      : [...prev, state]
  );
};
  /* ---------------- UI ---------------- */

  return (
    <div className="min-h-screen bg-background px-6 py-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">

        {/* ================= HEADER ================= */}
        <div className="flex justify-between items-start flex-wrap gap-6 pb-4 border-b">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight">
              Geospatial Analytics Hub
            </h1>
            <p className="text-sm text-muted-foreground">
              District-level performance tracking and resource allocation insights
            </p>
          </div>

          <div className="flex gap-2">
            <Button variant="outline">Export Map</Button>
            <Button variant="outline">Refresh Data</Button>
          </div>
        </div>

        {/* ================= BODY ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* -------- LEFT PANEL -------- */}
          <div className="lg:col-span-3 space-y-4">
            <LayerControl
  activeLayer={activeLayer}
  onLayerChange={handleLayerChange}
  selectedStates={selectedStates}
  toggleState={toggleState}
/>

            <TemporalFilter
              selectedPeriod={selectedPeriod}
              onPeriodChange={setSelectedPeriod}
              customRange={customRange}
              onCustomRangeChange={setCustomRange}
            />

            <DemographicFilter
              selectedDemographics={selectedDemographics}
              onDemographicChange={setSelectedDemographics}
            />
          </div>

          {/* -------- RIGHT PANEL -------- */}
          <div className="lg:col-span-9 space-y-6">

            {loading && (
              <div className="text-sm text-muted-foreground">
                Loading district analytics…
              </div>
            )}

            {/* ================= MAP ================= */}
            <div
              className="relative bg-white rounded-xl border overflow-hidden"
              style={{ height: '520px' }}
            >
             <InteractiveMap
  activeLayer={activeLayer}
  stressData={stressData}
  enrollmentDensityData={filteredEnrollmentDensityData}
  selectedStates={selectedStates}
  onDistrictClick={handleDistrictClick}
  selectedDistrict={selectedDistrict}
/>



              {/* 🔥 LEGEND OVER MAP */}
              <MapLegend
                activeLayer={activeLayer}
                legendData={legendData}
              />
            </div>

            {/* ================= DETAILS ================= */}
            {showCenterDetails && selectedDistrict && (
              <EnrollmentCenterDetails
                district={selectedDistrict}
                onClose={() => setShowCenterDetails(false)}
              />
            )}

            {/* ================= TABLE ================= */}
            <ComparativeAnalysisTable
              stressData={stressData}
              onDistrictSelect={handleDistrictSelect}
            />

          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default GeospatialAnalyticsHub;
