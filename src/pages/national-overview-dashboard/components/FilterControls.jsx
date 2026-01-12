import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FilterControls = ({ onFilterChange, onRefresh, isRefreshing }) => {
  const [timeRange, setTimeRange] = useState('24h');
  const [selectedState, setSelectedState] = useState('all');
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [autoRefresh, setAutoRefresh] = useState(true);

  const timeRanges = [
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 3 Months' },
    { value: '1y', label: 'Last Year' },
    { value: '3y', label: 'Last 3 Years' }
  ];

  const states = [
    { value: 'all', label: 'All States' },
    { value: 'maharashtra', label: 'Maharashtra' },
    { value: 'delhi', label: 'Delhi' },
    { value: 'karnataka', label: 'Karnataka' },
    { value: 'west-bengal', label: 'West Bengal' },
    { value: 'tamil-nadu', label: 'Tamil Nadu' },
    { value: 'telangana', label: 'Telangana' },
    { value: 'gujarat', label: 'Gujarat' },
    { value: 'rajasthan', label: 'Rajasthan' },
    { value: 'uttar-pradesh', label: 'Uttar Pradesh' }
  ];

  const handleTimeRangeChange = (value) => {
    setTimeRange(value);
    onFilterChange({ timeRange: value, state: selectedState, district: selectedDistrict });
  };

  const handleStateChange = (value) => {
    setSelectedState(value);
    setSelectedDistrict('all');
    onFilterChange({ timeRange, state: value, district: 'all' });
  };

  const handleAutoRefreshToggle = () => {
    setAutoRefresh(!autoRefresh);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="card bg-card mb-4 md:mb-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 flex-1">
          <div className="flex items-center gap-2">
            <Icon name="Calendar" size={18} color="var(--color-muted-foreground)" />
            <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">Time Range:</span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {timeRanges?.map((range) => (
              <button
                key={range?.value}
                onClick={() => handleTimeRangeChange(range?.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-smooth ${
                  timeRange === range?.value
                    ? 'bg-primary text-primary-foreground shadow-elevation-1'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {range?.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
          <div className="flex items-center gap-2">
            <Icon name="MapPin" size={18} color="var(--color-muted-foreground)" />
            <select
              value={selectedState}
              onChange={(e) => handleStateChange(e?.target?.value)}
              className="px-3 py-1.5 rounded-lg bg-muted text-sm font-medium text-foreground border-0 focus:outline-none focus:ring-2 focus:ring-ring flex-1 md:flex-initial"
            >
              {states?.map((state) => (
                <option key={state?.value} value={state?.value}>
                  {state?.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleAutoRefreshToggle}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-smooth ${
                autoRefresh
                  ? 'bg-success text-success-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              <Icon name={autoRefresh ? 'ToggleRight' : 'ToggleLeft'} size={16} />
              Auto-refresh
            </button>

            <Button
              variant="outline"
              size="sm"
              onClick={onRefresh}
              disabled={isRefreshing}
              iconName={isRefreshing ? 'Loader2' : 'RefreshCw'}
              iconPosition="left"
              className={isRefreshing ? 'animate-spin' : ''}
            >
              Refresh
            </Button>
          </div>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs font-caption text-muted-foreground">
            Live data connection active
          </span>
        </div>
        <span className="text-xs font-caption text-muted-foreground">
          Last updated: {new Date()?.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </motion.div>
  );
};

export default FilterControls;