import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import AlertNotification from '../../components/ui/AlertNotification';
import PerformanceKPICard from './components/PerformanceKPICard';
import PerformanceChart from './components/PerformanceChart';
import PerformanceLeaderboard from './components/PerformanceLeaderboard';
import PerformanceGrid from './components/PerformanceGrid.jsx';
import PerformanceFilters from './components/PerformanceFilters';

const PerformanceAnalytics = () => {
  useEffect(() => {
    document.title = 'Performance Analytics - Aadhaar Intelligence Dashboard';
  }, []);

  const kpiData = [
    {
      title: 'Avg Processing Time',
      value: 8.5,
      unit: 'min',
      target: 10,
      trend: 'down',
      trendValue: 12,
      iconName: 'Clock'
    },
    {
      title: 'Center Utilization',
      value: 87,
      unit: '%',
      target: 85,
      trend: 'up',
      trendValue: 5,
      iconName: 'Activity'
    },
    {
      title: 'Success Rate',
      value: 94,
      unit: '%',
      target: 90,
      trend: 'up',
      trendValue: 3,
      iconName: 'CheckCircle'
    },
    {
      title: 'Citizen Satisfaction',
      value: 4.6,
      unit: '/5',
      target: 4.5,
      trend: 'up',
      trendValue: 2,
      iconName: 'Star'
    }
  ];

  const handleFilterChange = (filters) => {
    console.log('Filters applied:', filters);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <AlertNotification />
      <div className="pt-16">
        <Breadcrumb />
        
        <main className="px-4 lg:px-6 py-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <h1 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-2">
              Performance Analytics
            </h1>
            <p className="text-base md:text-lg text-muted-foreground">
              Comprehensive monitoring of enrollment center efficiency and operational excellence
            </p>
          </motion.div>

          <PerformanceFilters onFilterChange={handleFilterChange} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
            {kpiData?.map((kpi, index) => (
              <PerformanceKPICard
                key={index}
                title={kpi?.title}
                value={kpi?.value}
                unit={kpi?.unit}
                target={kpi?.target}
                trend={kpi?.trend}
                trendValue={kpi?.trendValue}
                iconName={kpi?.iconName}
                delay={index * 0.1}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 mb-6">
            <div className="lg:col-span-8">
              <PerformanceChart />
            </div>
            <div className="lg:col-span-4">
              <PerformanceLeaderboard />
            </div>
          </div>

          <PerformanceGrid />
        </main>
      </div>
    </div>
  );
};

export default PerformanceAnalytics;