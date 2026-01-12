import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AlertQueue = ({ alerts, onInvestigate }) => {
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'enrollment_spike':
        return 'TrendingUp';
      case 'update_irregularity':
        return 'RefreshCw';
      case 'geographic_clustering':
        return 'MapPin';
      case 'system_performance':
        return 'Cpu';
      default:
        return 'AlertCircle';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'text-error';
      case 'high':
        return 'text-warning';
      case 'medium':
        return 'text-accent';
      default:
        return 'text-muted-foreground';
    }
  };

  const getCategoryLabel = (category) => {
    return category?.split('_')?.map(word => word?.charAt(0)?.toUpperCase() + word?.slice(1))?.join(' ');
  };

  return (
    <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg md:text-xl font-semibold font-heading text-foreground">
          Alert Queue
        </h3>
        <span className="text-xs font-caption px-2 py-1 rounded bg-error text-error-foreground">
          {alerts?.length} Active
        </span>
      </div>
      <div className="space-y-3 max-h-[600px] overflow-y-auto scrollbar-custom">
        {alerts?.map((alert) => (
          <div
            key={alert?.id}
            className="bg-background rounded-lg p-3 md:p-4 border border-border hover:border-primary transition-smooth cursor-pointer"
            onClick={() => onInvestigate(alert?.id)}
          >
            <div className="flex items-start gap-3">
              <div className={`flex-shrink-0 mt-1 ${getSeverityColor(alert?.severity)}`}>
                <Icon name={getCategoryIcon(alert?.category)} size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-semibold font-caption uppercase ${getSeverityColor(alert?.severity)}`}>
                    {alert?.severity}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {alert?.timestamp}
                  </span>
                </div>
                <h4 className="text-sm font-semibold font-heading text-foreground mb-1 line-clamp-2">
                  {alert?.title}
                </h4>
                <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                  {alert?.description}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-caption px-2 py-0.5 rounded bg-muted text-muted-foreground">
                    {getCategoryLabel(alert?.category)}
                  </span>
                  <span className="text-xs font-caption px-2 py-0.5 rounded bg-muted text-muted-foreground">
                    {alert?.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon name="Brain" size={14} color="var(--color-primary)" />
                  <span className="text-xs font-caption text-muted-foreground">
                    AI Confidence: {alert?.confidence}%
                  </span>
                </div>
                <Button variant="ghost" size="xs" iconName="ArrowRight" iconPosition="right">
                  Investigate
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertQueue;