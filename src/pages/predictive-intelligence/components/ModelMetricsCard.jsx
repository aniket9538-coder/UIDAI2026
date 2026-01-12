import React from 'react';
import Icon from '../../../components/AppIcon';

const ModelMetricsCard = ({ metrics }) => {
  const getAccuracyColor = (accuracy) => {
    if (accuracy >= 90) return 'text-success';
    if (accuracy >= 75) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base md:text-lg font-semibold font-heading text-foreground">
          Model Performance
        </h3>
        <Icon name="Activity" size={20} color="var(--color-primary)" />
      </div>
      <div className="space-y-4">
        {metrics?.map((metric, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                {metric?.name}
              </span>
              <span className={`text-lg font-bold font-heading ${getAccuracyColor(metric?.value)}`}>
                {metric?.value}%
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  metric?.value >= 90 ? 'bg-success' :
                  metric?.value >= 75 ? 'bg-warning' : 'bg-error'
                }`}
                style={{ width: `${metric?.value}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Last updated: {metric?.lastUpdate}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Icon name="RefreshCw" size={14} />
          <span>Model retraining scheduled: Daily at 02:00 AM</span>
        </div>
      </div>
    </div>
  );
};

export default ModelMetricsCard;