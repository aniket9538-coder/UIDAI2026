import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const PerformanceFilters = ({ onFilterChange }) => {
  const [centerType, setCenterType] = useState('all');
  const [performancePeriod, setPerformancePeriod] = useState('week');
  const [benchmarkType, setBenchmarkType] = useState('national');

  const centerTypeOptions = [
    { value: 'all', label: 'All Centers' },
    { value: 'enrollment', label: 'Enrollment Centers' },
    { value: 'update', label: 'Update Facilities' },
    { value: 'hybrid', label: 'Hybrid Centers' }
  ];

  const periodOptions = [
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' }
  ];

  const benchmarkOptions = [
    { value: 'national', label: 'National Average' },
    { value: 'state', label: 'State Average' },
    { value: 'district', label: 'District Average' },
    { value: 'custom', label: 'Custom Benchmark' }
  ];

  const handleReset = () => {
    setCenterType('all');
    setPerformancePeriod('week');
    setBenchmarkType('national');
    if (onFilterChange) {
      onFilterChange({ centerType: 'all', period: 'week', benchmark: 'national' });
    }
  };

  const handleApply = () => {
    if (onFilterChange) {
      onFilterChange({ 
        centerType, 
        period: performancePeriod, 
        benchmark: benchmarkType 
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="card mb-6"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
          <Icon name="SlidersHorizontal" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h2 className="text-lg font-semibold font-heading text-foreground">
            Performance Filters
          </h2>
          <p className="text-xs text-muted-foreground">
            Customize your analytics view
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Select
          label="Center Type"
          options={centerTypeOptions}
          value={centerType}
          onChange={setCenterType}
        />

        <Select
          label="Performance Period"
          options={periodOptions}
          value={performancePeriod}
          onChange={setPerformancePeriod}
        />

        <Select
          label="Benchmark Comparison"
          options={benchmarkOptions}
          value={benchmarkType}
          onChange={setBenchmarkType}
        />

        <div className="flex items-end gap-2">
          <Button 
            variant="outline" 
            onClick={handleReset}
            className="flex-1"
          >
            Reset
          </Button>
          <Button 
            variant="default" 
            onClick={handleApply}
            className="flex-1"
          >
            Apply
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default PerformanceFilters;