import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AlertBanner = ({ criticalAlerts, onAcknowledge, onEscalate }) => {
  if (!criticalAlerts || criticalAlerts?.length === 0) return null;

  const alert = criticalAlerts?.[0];

  const getSeverityStyles = (severity) => {
    switch (severity) {
      case 'critical':
        return 'bg-error/10 border-error text-error';
      case 'high':
        return 'bg-warning/10 border-warning text-warning';
      case 'medium':
        return 'bg-accent/10 border-accent text-accent';
      default:
        return 'bg-muted border-border text-muted-foreground';
    }
  };

  return (
    <div className={`w-full rounded-lg border-2 p-4 md:p-6 ${getSeverityStyles(alert?.severity)} animate-pulse`}>
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <div className="flex-shrink-0 mt-1">
            <Icon name="AlertTriangle" size={24} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold font-caption uppercase tracking-wider">
                {alert?.severity} Alert
              </span>
              <span className="text-xs opacity-75">
                {alert?.timestamp}
              </span>
            </div>
            <h3 className="text-base md:text-lg font-semibold font-heading mb-1">
              {alert?.title}
            </h3>
            <p className="text-sm md:text-base opacity-90">
              {alert?.description}
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className="text-xs font-caption px-2 py-1 rounded bg-background/20">
                {alert?.location}
              </span>
              <span className="text-xs font-caption px-2 py-1 rounded bg-background/20">
                Confidence: {alert?.confidence}%
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 w-full lg:w-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onAcknowledge(alert?.id)}
            className="flex-1 lg:flex-none"
          >
            Acknowledge
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={() => onEscalate(alert?.id)}
            className="flex-1 lg:flex-none"
          >
            Escalate
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AlertBanner;