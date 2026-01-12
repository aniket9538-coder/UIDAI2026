import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const Breadcrumb = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const routeMap = {
    '/national-overview-dashboard': { label: 'National Overview', parent: null },
    '/geospatial-analytics-hub': { label: 'Geographic Intelligence', parent: null },
    '/anomaly-detection-center': { label: 'Anomaly Detection', parent: null },
    '/predictive-intelligence': { label: 'Predictive Analytics', parent: null },
    '/performance-analytics': { label: 'Performance Monitoring', parent: null }
  };

  const generateBreadcrumbs = () => {
    const pathSegments = location?.pathname?.split('/')?.filter(Boolean);
    const breadcrumbs = [{ label: 'Home', path: '/' }];

    let currentPath = '';
    pathSegments?.forEach((segment) => {
      currentPath += `/${segment}`;
      const route = routeMap?.[currentPath];
      if (route) {
        breadcrumbs?.push({
          label: route?.label,
          path: currentPath
        });
      }
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  if (breadcrumbs?.length <= 1) {
    return null;
  }

  const handleNavigate = (path) => {
    if (path !== location?.pathname) {
      navigate(path);
    }
  };

  return (
    <nav className="flex items-center gap-2 px-4 lg:px-6 py-3 bg-background border-b border-border" aria-label="Breadcrumb">
      <ol className="flex items-center gap-2 flex-wrap">
        {breadcrumbs?.map((crumb, index) => {
          const isLast = index === breadcrumbs?.length - 1;
          const isClickable = !isLast && crumb?.path !== location?.pathname;

          return (
            <li key={crumb?.path} className="flex items-center gap-2">
              {index > 0 && (
                <Icon 
                  name="ChevronRight" 
                  size={16} 
                  color="var(--color-muted-foreground)" 
                  className="flex-shrink-0"
                />
              )}
              {isClickable ? (
                <button
                  onClick={() => handleNavigate(crumb?.path)}
                  className="text-sm font-medium font-caption text-muted-foreground hover:text-foreground transition-smooth"
                >
                  {crumb?.label}
                </button>
              ) : (
                <span 
                  className={`text-sm font-medium font-caption ${
                    isLast ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {crumb?.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;