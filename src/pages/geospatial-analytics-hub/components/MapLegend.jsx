import React from 'react';
import Icon from '../../../components/AppIcon';

const MapLegend = ({ activeLayer, legendData }) => {
  const getLegendConfig = () => {
    switch (activeLayer) {

      // 🔥 UPDATED – ENROLLMENT (MATCHES MAP DOTS)
      case 'enrollment':
        return {
          title: 'Enrollment Density',
          unit: 'per 1000 population',
          ranges: [
            { min: 0, max: 300, color: '#10B981', label: 'Low' },
            { min: 301, max: 500, color: '#F59E0B', label: 'Medium' },
            { min: 501, max: 700, color: '#EF4444', label: 'High' },
            { min: 701, max: 1000, color: '#B91C1C', label: 'Very High' }
          ]
        };

      case 'biometric':
        return {
          title: 'Biometric Updates',
          unit: 'updates/month',
          ranges: [
            { min: 0, max: 5000, color: '#DBEAFE', label: 'Very Low' },
            { min: 5000, max: 10000, color: '#93C5FD', label: 'Low' },
            { min: 10000, max: 15000, color: '#60A5FA', label: 'Moderate' },
            { min: 15000, max: 20000, color: '#3B82F6', label: 'High' },
            { min: 20000, max: 25000, color: '#2563EB', label: 'Very High' }
          ]
        };

      case 'address':
        return {
          title: 'Address Changes',
          unit: 'changes/month',
          ranges: [
            { min: 0, max: 3000, color: '#D1FAE5', label: 'Very Low' },
            { min: 3000, max: 6000, color: '#6EE7B7', label: 'Low' },
            { min: 6000, max: 9000, color: '#34D399', label: 'Moderate' },
            { min: 9000, max: 12000, color: '#10B981', label: 'High' },
            { min: 12000, max: 15000, color: '#059669', label: 'Very High' }
          ]
        };

      case 'anomaly':
        return {
          title: 'Anomaly Zones',
          unit: 'risk level',
          ranges: [
            { min: 0, max: 20, color: '#D1FAE5', label: 'Normal' },
            { min: 20, max: 40, color: '#FEF3C7', label: 'Low Risk' },
            { min: 40, max: 60, color: '#FED7AA', label: 'Moderate Risk' },
            { min: 60, max: 80, color: '#FCA5A5', label: 'High Risk' },
            { min: 80, max: 100, color: '#EF4444', label: 'Critical' }
          ]
        };

      case 'stress':
        return {
          title: 'Stress Index',
          unit: 'Composite Load Score',
          ranges: [
            { min: 0, max: 40, color: '#22C55E', label: 'Low Stress' },
            { min: 41, max: 70, color: '#FACC15', label: 'Moderate Stress' },
            { min: 71, max: 100, color: '#DC2626', label: 'High Stress' }
          ]
        };

      default:
        return null;
    }
  };

  const config = getLegendConfig();
  if (!config) return null;

  return (
    <div className="bg-card rounded-lg shadow-elevation-2 p-4 border border-border">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-sm">{config.title}</h3>
        <Icon name="Info" size={16} color="var(--color-muted-foreground)" />
      </div>

      <p className="text-xs text-muted-foreground mb-3">
        {config.unit}
      </p>

      <div className="space-y-2">
        {config.ranges.map((range, index) => (
          <div key={index} className="flex items-center gap-2">
            <div
              className="w-6 h-3 rounded-full border"
              style={{ backgroundColor: range.color }}
            />
            <div className="flex-1 flex justify-between">
              <span className="text-xs">{range.label}</span>
              <span className="text-xs text-muted-foreground">
                {range.min} – {range.max}
              </span>
            </div>
          </div>
        ))}
      </div>

      {legendData && (
        <div className="mt-4 pt-4 border-t text-xs">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Selected Value</span>
            <span className="font-semibold">
              {legendData.value?.toFixed(1)}
              {activeLayer === 'enrollment' && ' /1000'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapLegend;
