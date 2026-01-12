import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const AlertNotification = () => {
  const navigate = useNavigate();
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'error',
      title: 'Critical Anomaly Detected',
      message: 'Unusual enrollment spike detected in Maharashtra district',
      timestamp: new Date(Date.now() - 300000),
      path: '/anomaly-detection-center',
      autoClose: false
    },
    {
      id: 2,
      type: 'warning',
      title: 'System Performance Alert',
      message: 'Response time exceeding threshold in North region',
      timestamp: new Date(Date.now() - 600000),
      path: '/performance-analytics',
      autoClose: true
    },
    {
      id: 3,
      type: 'success',
      title: 'Data Sync Complete',
      message: 'Real-time data synchronization successful',
      timestamp: new Date(Date.now() - 120000),
      path: null,
      autoClose: true
    }
  ]);

  const [dismissedAlerts, setDismissedAlerts] = useState([]);

  useEffect(() => {
    const timers = alerts?.filter(alert => alert?.autoClose && !dismissedAlerts?.includes(alert?.id))?.map(alert => 
        setTimeout(() => {
          handleDismiss(alert?.id);
        }, 5000)
      );

    return () => timers?.forEach(timer => clearTimeout(timer));
  }, [alerts, dismissedAlerts]);

  const handleDismiss = (id) => {
    setDismissedAlerts(prev => [...prev, id]);
  };

  const handleAlertClick = (alert) => {
    if (alert?.path) {
      navigate(alert?.path);
      handleDismiss(alert?.id);
    }
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'error':
        return 'AlertCircle';
      case 'warning':
        return 'AlertTriangle';
      case 'success':
        return 'CheckCircle';
      default:
        return 'Info';
    }
  };

  const getAlertStyles = (type) => {
    switch (type) {
      case 'error':
        return 'bg-error text-error-foreground border-error';
      case 'warning':
        return 'bg-warning text-warning-foreground border-warning';
      case 'success':
        return 'bg-success text-success-foreground border-success';
      default:
        return 'bg-primary text-primary-foreground border-primary';
    }
  };

  const formatTimestamp = (date) => {
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);
    
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return date?.toLocaleDateString();
  };

  const visibleAlerts = alerts?.filter(alert => !dismissedAlerts?.includes(alert?.id));

  if (visibleAlerts?.length === 0) {
    return null;
  }

  return (
    <div className="fixed top-20 right-4 z-alert flex flex-col gap-3 w-full max-w-md">
      {visibleAlerts?.map((alert, index) => (
        <div
          key={alert?.id}
          className={`
            ${getAlertStyles(alert?.type)}
            rounded-lg shadow-elevation-3 border-l-4
            animate-in slide-in-from-right duration-250
            ${alert?.path ? 'cursor-pointer hover:shadow-elevation-4' : ''}
          `}
          style={{
            animationDelay: `${index * 100}ms`
          }}
          onClick={() => alert?.path && handleAlertClick(alert)}
        >
          <div className="flex items-start gap-3 p-4">
            <div className="flex-shrink-0 mt-0.5">
              <Icon name={getAlertIcon(alert?.type)} size={20} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h4 className="font-semibold font-heading text-sm">
                  {alert?.title}
                </h4>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e?.stopPropagation();
                    handleDismiss(alert?.id);
                  }}
                  className="flex-shrink-0 -mt-1 -mr-1 hover:bg-white/20"
                >
                  <Icon name="X" size={16} />
                </Button>
              </div>
              
              <p className="text-sm opacity-90 mb-2">
                {alert?.message}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-xs font-caption opacity-75">
                  {formatTimestamp(alert?.timestamp)}
                </span>
                {alert?.path && (
                  <span className="text-xs font-caption font-medium flex items-center gap-1">
                    View Details
                    <Icon name="ArrowRight" size={12} />
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AlertNotification;