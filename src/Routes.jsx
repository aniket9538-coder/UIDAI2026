import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AnomalyDetectionCenter from './pages/anomaly-detection-center';
import NationalOverviewDashboard from './pages/national-overview-dashboard';
import PerformanceAnalytics from './pages/performance-analytics';
import PredictiveIntelligence from './pages/predictive-intelligence';
import GeospatialAnalyticsHub from './pages/geospatial-analytics-hub';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<NationalOverviewDashboard />} />
        <Route path="/anomaly-detection-center" element={<AnomalyDetectionCenter />} />
        <Route path="/national-overview-dashboard" element={<NationalOverviewDashboard />} />
        <Route path="/performance-analytics" element={<PerformanceAnalytics />} />
        <Route path="/predictive-intelligence" element={<PredictiveIntelligence />} />
        <Route path="/geospatial-analytics-hub" element={<GeospatialAnalyticsHub />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
