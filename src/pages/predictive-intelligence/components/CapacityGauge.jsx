import React from 'react';
import Icon from '../../../components/AppIcon';

const CapacityGauge = ({ center }) => {
  const getUtilizationColor = (utilization) => {
    if (utilization >= 90) return 'text-error';
    if (utilization >= 75) return 'text-warning';
    return 'text-success';
  };

  const getUtilizationBg = (utilization) => {
    if (utilization >= 90) return 'bg-error';
    if (utilization >= 75) return 'bg-warning';
    return 'bg-success';
  };

  const getStatusIcon = (utilization) => {
    if (utilization >= 90) return 'AlertCircle';
    if (utilization >= 75) return 'AlertTriangle';
    return 'CheckCircle';
  };

  return (
    <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border hover:shadow-elevation-2 transition-smooth">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold font-heading text-foreground truncate">
            {center?.name}
          </h4>
          <p className="text-xs text-muted-foreground mt-0.5">
            {center?.location}
          </p>
        </div>
        <Icon 
          name={getStatusIcon(center?.predictedUtilization)} 
          size={18} 
          color={
            center?.predictedUtilization >= 90 ? 'var(--color-error)' :
            center?.predictedUtilization >= 75 ? 'var(--color-warning)': 'var(--color-success)'
          }
        />
      </div>
      <div className="relative w-full h-2 bg-muted rounded-full overflow-hidden mb-2">
        <div
          className={`h-full rounded-full transition-all duration-500 ${getUtilizationBg(center?.predictedUtilization)}`}
          style={{ width: `${center?.predictedUtilization}%` }}
        />
      </div>
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">Predicted Utilization</span>
        <span className={`font-bold font-heading ${getUtilizationColor(center?.predictedUtilization)}`}>
          {center?.predictedUtilization}%
        </span>
      </div>
      <div className="mt-3 pt-3 border-t border-border space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Current Capacity:</span>
          <span className="font-medium text-foreground">{center?.currentCapacity?.toLocaleString('en-IN')}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Predicted Load:</span>
          <span className="font-medium text-foreground">{center?.predictedLoad?.toLocaleString('en-IN')}</span>
        </div>
      </div>
    </div>
  );
};

export default CapacityGauge;