import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ onApplyFilters, savedPresets }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState({
    anomalyType: [],
    severity: [],
    location: '',
    dateRange: 'last_24h',
    confidenceMin: 50
  });

  const anomalyTypes = [
    { value: 'enrollment_spike', label: 'Enrollment Spike' },
    { value: 'update_irregularity', label: 'Update Irregularity' },
    { value: 'geographic_clustering', label: 'Geographic Clustering' },
    { value: 'system_performance', label: 'System Performance' }
  ];

  const severityLevels = [
    { value: 'critical', label: 'Critical' },
    { value: 'high', label: 'High' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' }
  ];

  const dateRanges = [
    { value: 'last_1h', label: 'Last 1 Hour' },
    { value: 'last_6h', label: 'Last 6 Hours' },
    { value: 'last_24h', label: 'Last 24 Hours' },
    { value: 'last_7d', label: 'Last 7 Days' },
    { value: 'last_30d', label: 'Last 30 Days' }
  ];

  const locations = [
    { value: '', label: 'All Locations' },
    { value: 'maharashtra', label: 'Maharashtra' },
    { value: 'karnataka', label: 'Karnataka' },
    { value: 'tamil_nadu', label: 'Tamil Nadu' },
    { value: 'uttar_pradesh', label: 'Uttar Pradesh' },
    { value: 'west_bengal', label: 'West Bengal' }
  ];

  const handleAnomalyTypeChange = (type) => {
    setFilters(prev => ({
      ...prev,
      anomalyType: prev?.anomalyType?.includes(type)
        ? prev?.anomalyType?.filter(t => t !== type)
        : [...prev?.anomalyType, type]
    }));
  };

  const handleSeverityChange = (severity) => {
    setFilters(prev => ({
      ...prev,
      severity: prev?.severity?.includes(severity)
        ? prev?.severity?.filter(s => s !== severity)
        : [...prev?.severity, severity]
    }));
  };

  const handleApply = () => {
    onApplyFilters(filters);
    setIsExpanded(false);
  };

  const handleReset = () => {
    setFilters({
      anomalyType: [],
      severity: [],
      location: '',
      dateRange: 'last_24h',
      confidenceMin: 50
    });
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-2">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 md:p-6 hover:bg-muted/50 transition-smooth"
      >
        <div className="flex items-center gap-3">
          <Icon name="Filter" size={20} color="var(--color-primary)" />
          <h3 className="text-lg font-semibold font-heading text-foreground">
            Advanced Filters
          </h3>
        </div>
        <Icon
          name={isExpanded ? 'ChevronUp' : 'ChevronDown'}
          size={20}
          color="var(--color-muted-foreground)"
        />
      </button>
      {isExpanded && (
        <div className="border-t border-border p-4 md:p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-semibold font-heading text-foreground mb-3 block">
                Anomaly Type
              </label>
              <div className="space-y-2">
                {anomalyTypes?.map((type) => (
                  <Checkbox
                    key={type?.value}
                    label={type?.label}
                    checked={filters?.anomalyType?.includes(type?.value)}
                    onChange={() => handleAnomalyTypeChange(type?.value)}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold font-heading text-foreground mb-3 block">
                Severity Level
              </label>
              <div className="space-y-2">
                {severityLevels?.map((severity) => (
                  <Checkbox
                    key={severity?.value}
                    label={severity?.label}
                    checked={filters?.severity?.includes(severity?.value)}
                    onChange={() => handleSeverityChange(severity?.value)}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Location"
              options={locations}
              value={filters?.location}
              onChange={(value) => setFilters(prev => ({ ...prev, location: value }))}
            />

            <Select
              label="Time Range"
              options={dateRanges}
              value={filters?.dateRange}
              onChange={(value) => setFilters(prev => ({ ...prev, dateRange: value }))}
            />
          </div>

          <div>
            <label className="text-sm font-semibold font-heading text-foreground mb-2 block">
              Minimum Confidence: {filters?.confidenceMin}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={filters?.confidenceMin}
              onChange={(e) => setFilters(prev => ({ ...prev, confidenceMin: parseInt(e?.target?.value) }))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-xs font-caption text-muted-foreground mt-1">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>

          {savedPresets && savedPresets?.length > 0 && (
            <div>
              <label className="text-sm font-semibold font-heading text-foreground mb-2 block">
                Saved Presets
              </label>
              <div className="flex flex-wrap gap-2">
                {savedPresets?.map((preset) => (
                  <button
                    key={preset?.id}
                    onClick={() => setFilters(preset?.filters)}
                    className="px-3 py-1.5 text-sm font-caption rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-smooth"
                  >
                    {preset?.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 pt-4 border-t border-border">
            <Button variant="outline" onClick={handleReset} className="flex-1">
              Reset
            </Button>
            <Button variant="default" onClick={handleApply} className="flex-1">
              Apply Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;