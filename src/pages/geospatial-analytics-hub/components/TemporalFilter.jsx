import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const TemporalFilter = ({ selectedPeriod, onPeriodChange, customRange, onCustomRangeChange }) => {
  const [showCustomRange, setShowCustomRange] = useState(false);

  const fiscalYearOptions = [
    { value: 'FY2025-26', label: 'FY 2025-26 (Current)' },
    { value: 'FY2024-25', label: 'FY 2024-25' },
    { value: 'FY2023-24', label: 'FY 2023-24' },
    { value: 'FY2022-23', label: 'FY 2022-23' }
  ];

  const quarterOptions = [
    { value: 'Q4', label: 'Q4 (Jan-Mar 2026)' },
    { value: 'Q3', label: 'Q3 (Oct-Dec 2025)' },
    { value: 'Q2', label: 'Q2 (Jul-Sep 2025)' },
    { value: 'Q1', label: 'Q1 (Apr-Jun 2025)' }
  ];

  const monthOptions = [
    { value: 'Jan2026', label: 'January 2026' },
    { value: 'Dec2025', label: 'December 2025' },
    { value: 'Nov2025', label: 'November 2025' },
    { value: 'Oct2025', label: 'October 2025' }
  ];

  return (
    <div className="bg-card rounded-lg shadow-elevation-2 p-4 border border-border">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="Calendar" size={18} color="var(--color-primary)" />
        <h3 className="font-semibold font-heading text-sm text-foreground">
          Temporal Filters
        </h3>
      </div>
      <div className="space-y-4">
        <Select
          label="Fiscal Year"
          options={fiscalYearOptions}
          value={selectedPeriod?.fiscalYear}
          onChange={(value) => onPeriodChange({ ...selectedPeriod, fiscalYear: value })}
        />

        <Select
          label="Quarter"
          options={quarterOptions}
          value={selectedPeriod?.quarter}
          onChange={(value) => onPeriodChange({ ...selectedPeriod, quarter: value })}
        />

        <Select
          label="Month"
          options={monthOptions}
          value={selectedPeriod?.month}
          onChange={(value) => onPeriodChange({ ...selectedPeriod, month: value })}
        />

        <div className="pt-4 border-t border-border">
          <Button
            variant="outline"
            fullWidth
            iconName={showCustomRange ? 'ChevronUp' : 'ChevronDown'}
            iconPosition="right"
            onClick={() => setShowCustomRange(!showCustomRange)}
          >
            Custom Date Range
          </Button>

          {showCustomRange && (
            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-caption text-muted-foreground mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  value={customRange?.start}
                  onChange={(e) => onCustomRangeChange({ ...customRange, start: e?.target?.value })}
                  className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm text-foreground transition-smooth focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <label className="block text-xs font-caption text-muted-foreground mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  value={customRange?.end}
                  onChange={(e) => onCustomRangeChange({ ...customRange, end: e?.target?.value })}
                  className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm text-foreground transition-smooth focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 pt-2">
          <Icon name="Clock" size={14} color="var(--color-muted-foreground)" />
          <span className="text-xs font-caption text-muted-foreground">
            Last updated: 06/01/2026 08:15 AM
          </span>
        </div>
      </div>
    </div>
  );
};

export default TemporalFilter;