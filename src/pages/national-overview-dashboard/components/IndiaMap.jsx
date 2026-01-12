import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const IndiaMap = ({ selectedLayer, onDistrictClick }) => {
  const [hoveredDistrict, setHoveredDistrict] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  const districts = [
    { id: 1, name: "Mumbai", state: "Maharashtra", lat: 19.0760, lng: 72.8777, enrollments: 2500000, updates: 450000, anomalyScore: 85, color: "#DC2626" },
    { id: 2, name: "Delhi Central", state: "Delhi", lat: 28.6139, lng: 77.2090, enrollments: 1800000, updates: 320000, anomalyScore: 45, color: "#F59E0B" },
    { id: 3, name: "Bangalore Urban", state: "Karnataka", lat: 12.9716, lng: 77.5946, enrollments: 2200000, updates: 380000, anomalyScore: 25, color: "#059669" },
    { id: 4, name: "Kolkata", state: "West Bengal", lat: 22.5726, lng: 88.3639, enrollments: 1600000, updates: 290000, anomalyScore: 55, color: "#F59E0B" },
    { id: 5, name: "Chennai", state: "Tamil Nadu", lat: 13.0827, lng: 80.2707, enrollments: 1900000, updates: 340000, anomalyScore: 30, color: "#059669" },
    { id: 6, name: "Hyderabad", state: "Telangana", lat: 17.3850, lng: 78.4867, enrollments: 1700000, updates: 310000, anomalyScore: 40, color: "#F59E0B" },
    { id: 7, name: "Pune", state: "Maharashtra", lat: 18.5204, lng: 73.8567, enrollments: 1400000, updates: 260000, anomalyScore: 20, color: "#059669" },
    { id: 8, name: "Ahmedabad", state: "Gujarat", lat: 23.0225, lng: 72.5714, enrollments: 1500000, updates: 270000, anomalyScore: 35, color: "#059669" },
    { id: 9, name: "Jaipur", state: "Rajasthan", lat: 26.9124, lng: 75.7873, enrollments: 1200000, updates: 220000, anomalyScore: 50, color: "#F59E0B" },
    { id: 10, name: "Lucknow", state: "Uttar Pradesh", lat: 26.8467, lng: 80.9462, enrollments: 1300000, updates: 240000, anomalyScore: 60, color: "#F59E0B" }
  ];

  const getLayerValue = (district) => {
    switch (selectedLayer) {
      case 'enrollment':
        return district?.enrollments;
      case 'updates':
        return district?.updates;
      case 'anomaly':
        return district?.anomalyScore;
      default:
        return district?.enrollments;
    }
  };

  const getLayerLabel = () => {
    switch (selectedLayer) {
      case 'enrollment':
        return 'Enrollments';
      case 'updates':
        return 'Updates';
      case 'anomaly':
        return 'Anomaly Score';
      default:
        return 'Enrollments';
    }
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.2, 2));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.2, 1));
  };

  const handleReset = () => {
    setZoomLevel(1);
  };

  return (
    <div className="card bg-card h-full">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div>
          <h3 className="text-lg md:text-xl lg:text-2xl font-semibold font-heading text-foreground">
            Interactive District Map
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {getLayerLabel()} visualization across India
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleZoomOut}
            className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-lg bg-muted hover:bg-muted/80 transition-smooth"
            title="Zoom Out"
          >
            <Icon name="ZoomOut" size={18} />
          </button>
          <button
            onClick={handleReset}
            className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-lg bg-muted hover:bg-muted/80 transition-smooth"
            title="Reset View"
          >
            <Icon name="Maximize2" size={18} />
          </button>
          <button
            onClick={handleZoomIn}
            className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-lg bg-muted hover:bg-muted/80 transition-smooth"
            title="Zoom In"
          >
            <Icon name="ZoomIn" size={18} />
          </button>
        </div>
      </div>
      <div className="relative w-full h-96 md:h-[500px] lg:h-[600px] bg-muted/30 rounded-lg overflow-hidden">
        <motion.div
          animate={{ scale: zoomLevel }}
          transition={{ duration: 0.3 }}
          className="w-full h-full flex items-center justify-center"
        >
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title="India Map"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=20.5937,78.9629&z=5&output=embed"
            className="border-0"
          />
        </motion.div>

        <div className="absolute top-4 right-4 bg-card rounded-lg shadow-elevation-2 p-3 md:p-4 max-w-xs">
          <h4 className="text-sm font-semibold font-heading text-foreground mb-2">
            Legend
          </h4>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-success" />
              <span className="text-xs text-muted-foreground">Low Risk (0-40)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-warning" />
              <span className="text-xs text-muted-foreground">Medium Risk (41-70)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-error" />
              <span className="text-xs text-muted-foreground">High Risk (71-100)</span>
            </div>
          </div>
        </div>

        {hoveredDistrict && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-4 left-4 bg-card rounded-lg shadow-elevation-3 p-3 md:p-4 max-w-sm"
          >
            <h4 className="text-sm font-semibold font-heading text-foreground mb-2">
              {hoveredDistrict?.name}, {hoveredDistrict?.state}
            </h4>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">
                Enrollments: <span className="font-medium text-foreground">{hoveredDistrict?.enrollments?.toLocaleString('en-IN')}</span>
              </p>
              <p className="text-xs text-muted-foreground">
                Updates: <span className="font-medium text-foreground">{hoveredDistrict?.updates?.toLocaleString('en-IN')}</span>
              </p>
              <p className="text-xs text-muted-foreground">
                Anomaly Score: <span className={`font-medium ${hoveredDistrict?.anomalyScore > 70 ? 'text-error' : hoveredDistrict?.anomalyScore > 40 ? 'text-warning' : 'text-success'}`}>
                  {hoveredDistrict?.anomalyScore}
                </span>
              </p>
            </div>
          </motion.div>
        )}
      </div>
      <div className="mt-4 md:mt-6 grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
        {districts?.slice(0, 5)?.map((district) => (
          <button
            key={district?.id}
            onClick={() => onDistrictClick(district)}
            onMouseEnter={() => setHoveredDistrict(district)}
            onMouseLeave={() => setHoveredDistrict(null)}
            className="flex flex-col items-start p-3 rounded-lg bg-muted hover:bg-muted/80 transition-smooth text-left"
          >
            <div className="flex items-center gap-2 mb-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: district?.color }}
              />
              <span className="text-xs font-medium text-foreground line-clamp-1">
                {district?.name}
              </span>
            </div>
            <span className="text-xs text-muted-foreground">
              {getLayerValue(district)?.toLocaleString('en-IN')}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default IndiaMap;