import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isConnected, setIsConnected] = useState(true);
  const [alertCount, setAlertCount] = useState(3);

  const navigationItems = [
    {
      label: 'National Overview',
      path: '/national-overview-dashboard',
      icon: 'LayoutDashboard',
      tooltip: 'Executive-level KPIs and national trends'
    },
    {
      label: 'Geographic Intelligence',
      path: '/geospatial-analytics-hub',
      icon: 'Map',
      tooltip: 'District-level analytics and resource allocation'
    },
    {
      label: 'Anomaly Detection',
      path: '/anomaly-detection-center',
      icon: 'AlertTriangle',
      tooltip: 'Real-time monitoring and pattern identification',
      badge: alertCount
    },
    {
      label: 'Predictive Analytics',
      path: '/predictive-intelligence',
      icon: 'TrendingUp',
      tooltip: 'Advanced forecasting and capacity planning'
    },
    {
      label: 'Performance Monitoring',
      path: '/performance-analytics',
      icon: 'BarChart3',
      tooltip: 'Operational efficiency and center utilization'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const formatLastUpdate = (date) => {
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);
    
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return date?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const handleRefresh = () => {
    setLastUpdate(new Date());
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-navigation bg-card shadow-elevation-2">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
            <Icon name="Shield" size={24} color="var(--color-primary)" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-semibold font-heading text-foreground">
              Aadhaar Intelligence
            </h1>
            <p className="text-xs font-caption text-muted-foreground">
              UIDAI Analytics Dashboard
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-2">
          {navigationItems?.map((item) => {
            const isActive = location?.pathname === item?.path;
            return (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`
                  relative flex items-center gap-2 px-3 py-2 rounded-lg
                  font-medium text-sm transition-smooth
                  ${isActive 
                    ? 'bg-primary text-primary-foreground shadow-elevation-1' 
                    : 'text-foreground hover:bg-muted hover:text-foreground'
                  }
                `}
                title={item?.tooltip}
              >
                <Icon name={item?.icon} size={18} />
                <span>{item?.label}</span>
                {item?.badge && item?.badge > 0 && (
                  <span className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 text-xs font-semibold rounded-full bg-error text-error-foreground">
                    {item?.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Status and Actions */}
        <div className="flex items-center gap-3">
          {/* Connection Status */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-success animate-pulse' : 'bg-error'}`} />
            <span className="text-xs font-caption text-muted-foreground">
              {isConnected ? 'Live' : 'Offline'}
            </span>
          </div>

          {/* Last Update */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted">
            <Icon name="Clock" size={14} color="var(--color-muted-foreground)" />
            <span className="text-xs font-caption text-muted-foreground">
              {formatLastUpdate(lastUpdate)}
            </span>
          </div>

          {/* Refresh Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleRefresh}
            className="hidden md:flex"
          >
            <Icon name="RefreshCw" size={18} />
          </Button>

          {/* User Menu */}
          <Button variant="ghost" size="icon" className="hidden md:flex">
            <Icon name="User" size={18} />
          </Button>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden"
          >
            <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
          </Button>
        </div>
      </div>
      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-16 z-navigation bg-background">
          <nav className="flex flex-col p-4 gap-2">
            {navigationItems?.map((item) => {
              const isActive = location?.pathname === item?.path;
              return (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`
                    relative flex items-center gap-3 px-4 py-3 rounded-lg
                    font-medium text-base transition-smooth
                    ${isActive 
                      ? 'bg-primary text-primary-foreground shadow-elevation-1' 
                      : 'text-foreground hover:bg-muted'
                    }
                  `}
                >
                  <Icon name={item?.icon} size={20} />
                  <span className="flex-1 text-left">{item?.label}</span>
                  {item?.badge && item?.badge > 0 && (
                    <span className="flex items-center justify-center w-6 h-6 text-xs font-semibold rounded-full bg-error text-error-foreground">
                      {item?.badge}
                    </span>
                  )}
                </button>
              );
            })}

            {/* Mobile Status Info */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-success animate-pulse' : 'bg-error'}`} />
                <span className="text-sm font-caption text-muted-foreground">
                  {isConnected ? 'Live Connection' : 'Offline'}
                </span>
              </div>
              <span className="text-sm font-caption text-muted-foreground">
                {formatLastUpdate(lastUpdate)}
              </span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;