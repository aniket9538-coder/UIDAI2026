import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const AlertFeed = ({ alerts, onAlertClick }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'bg-error text-error-foreground';
      case 'high':
        return 'bg-warning text-warning-foreground';
      case 'medium':
        return 'bg-accent text-accent-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return 'AlertCircle';
      case 'high':
        return 'AlertTriangle';
      case 'medium':
        return 'Info';
      default:
        return 'Bell';
    }
  };

  const formatTimestamp = (date) => {
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);
    
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return date?.toLocaleDateString('en-IN');
  };

  return (
    <div className="card bg-card h-full flex flex-col">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div>
          <h3 className="text-lg md:text-xl lg:text-2xl font-semibold font-heading text-foreground">
            Real-time Alerts
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {alerts?.length} active notifications
          </p>
        </div>
        <button className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-lg bg-muted hover:bg-muted/80 transition-smooth">
          <Icon name="Settings" size={18} />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-custom space-y-3">
        {alerts?.map((alert, index) => (
          <motion.button
            key={alert?.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            onClick={() => onAlertClick(alert)}
            className="w-full text-left p-3 md:p-4 rounded-lg bg-muted hover:bg-muted/80 transition-smooth"
          >
            <div className="flex items-start gap-3">
              <div className={`flex-shrink-0 flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-lg ${getSeverityColor(alert?.severity)}`}>
                <Icon name={getSeverityIcon(alert?.severity)} size={18} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="text-sm font-semibold font-heading text-foreground line-clamp-2">
                    {alert?.title}
                  </h4>
                  {alert?.isNew && (
                    <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-primary text-primary-foreground">
                      New
                    </span>
                  )}
                </div>
                
                <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                  {alert?.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs font-caption text-muted-foreground">
                    {alert?.location}
                  </span>
                  <span className="text-xs font-caption text-muted-foreground">
                    {formatTimestamp(alert?.timestamp)}
                  </span>
                </div>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <button className="w-full flex items-center justify-center gap-2 py-2 text-sm font-medium text-primary hover:text-primary/80 transition-smooth">
          View All Alerts
          <Icon name="ArrowRight" size={16} />
        </button>
      </div>
    </div>
  );
};

export default AlertFeed;