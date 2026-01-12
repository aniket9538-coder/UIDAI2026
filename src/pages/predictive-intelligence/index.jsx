import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import AlertNotification from '../../components/ui/AlertNotification';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import PredictionHorizonSelector from './components/PredictionHorizonSelector';
import ModelMetricsCard from './components/ModelMetricsCard';
import ForecastChart from './components/ForecastChart';
import CapacityGauge from './components/CapacityGauge';
import ScenarioPlanner from './components/ScenarioPlanner';
import DistrictPredictionTable from './components/DistrictPredictionTable';
import TrendDecomposition from './components/TrendDecomposition';

const PredictiveIntelligence = () => {
  const [selectedHorizon, setSelectedHorizon] = useState('30days');
  const [showConfidenceInterval, setShowConfidenceInterval] = useState(true);
  const [showHistorical, setShowHistorical] = useState(true);
  const [activeScenario, setActiveScenario] = useState('baseline');

  const horizonOptions = [
    { value: '7days', label: '7 Days', shortLabel: '7D', icon: 'Calendar' },
    { value: '30days', label: '30 Days', shortLabel: '30D', icon: 'Calendar' },
    { value: '90days', label: '90 Days', shortLabel: '90D', icon: 'Calendar' },
    { value: '6months', label: '6 Months', shortLabel: '6M', icon: 'CalendarRange' }
  ];

  const modelMetrics = [
    { name: 'Overall Accuracy', value: 92, lastUpdate: '06/01/2026 02:00 AM' },
    { name: 'Enrollment Forecast', value: 94, lastUpdate: '06/01/2026 02:00 AM' },
    { name: 'Capacity Prediction', value: 89, lastUpdate: '06/01/2026 02:00 AM' },
    { name: 'Anomaly Detection', value: 91, lastUpdate: '06/01/2026 02:00 AM' }
  ];

  const forecastData = [
    { date: '01/01', forecast: 125000, historical: 120000, upperBound: 135000, lowerBound: 115000 },
    { date: '08/01', forecast: 132000, historical: 128000, upperBound: 142000, lowerBound: 122000 },
    { date: '15/01', forecast: 145000, historical: 138000, upperBound: 158000, lowerBound: 132000 },
    { date: '22/01', forecast: 158000, historical: 152000, upperBound: 172000, lowerBound: 144000 },
    { date: '29/01', forecast: 168000, historical: null, upperBound: 185000, lowerBound: 151000 },
    { date: '05/02', forecast: 175000, historical: null, upperBound: 195000, lowerBound: 155000 },
    { date: '12/02', forecast: 182000, historical: null, upperBound: 205000, lowerBound: 159000 },
    { date: '19/02', forecast: 188000, historical: null, upperBound: 212000, lowerBound: 164000 },
    { date: '26/02', forecast: 195000, historical: null, upperBound: 220000, lowerBound: 170000 }
  ];

  const capacityCenters = [
    {
      name: 'Mumbai Central',
      location: 'Maharashtra',
      currentCapacity: 5000,
      predictedLoad: 4750,
      predictedUtilization: 95
    },
    {
      name: 'Delhi North',
      location: 'Delhi',
      currentCapacity: 4500,
      predictedLoad: 3825,
      predictedUtilization: 85
    },
    {
      name: 'Bangalore Tech Park',
      location: 'Karnataka',
      currentCapacity: 4000,
      predictedLoad: 2800,
      predictedUtilization: 70
    },
    {
      name: 'Kolkata East',
      location: 'West Bengal',
      currentCapacity: 3500,
      predictedLoad: 3150,
      predictedUtilization: 90
    },
    {
      name: 'Chennai Central',
      location: 'Tamil Nadu',
      currentCapacity: 3800,
      predictedLoad: 2660,
      predictedUtilization: 70
    },
    {
      name: 'Hyderabad HITEC',
      location: 'Telangana',
      currentCapacity: 3200,
      predictedLoad: 2400,
      predictedUtilization: 75
    }
  ];

  const scenarios = [
    {
      id: 'baseline',
      name: 'Baseline',
      icon: 'Activity',
      description: 'Current trends continue'
    },
    {
      id: 'policy',
      name: 'Policy Change',
      icon: 'FileText',
      description: 'New enrollment drive impact'
    },
    {
      id: 'seasonal',
      name: 'Seasonal Peak',
      icon: 'TrendingUp',
      description: 'Festival season surge'
    },
    {
      id: 'demographic',
      name: 'Demographic Shift',
      icon: 'Users',
      description: 'Migration patterns change'
    }
  ];

  const districtPredictions = [
    {
      district: 'Mumbai',
      state: 'Maharashtra',
      predictedVolume: 185000,
      recommendedStaff: 45,
      infrastructureNeeds: ['Kiosks', 'Biometric'],
      capacityRisk: 'High'
    },
    {
      district: 'Delhi',
      state: 'Delhi',
      predictedVolume: 165000,
      recommendedStaff: 40,
      infrastructureNeeds: ['Staff', 'Systems'],
      capacityRisk: 'Medium'
    },
    {
      district: 'Bangalore',
      state: 'Karnataka',
      predictedVolume: 142000,
      recommendedStaff: 35,
      infrastructureNeeds: ['Kiosks'],
      capacityRisk: 'Low'
    },
    {
      district: 'Kolkata',
      state: 'West Bengal',
      predictedVolume: 128000,
      recommendedStaff: 32,
      infrastructureNeeds: ['Biometric', 'Staff'],
      capacityRisk: 'Medium'
    },
    {
      district: 'Chennai',
      state: 'Tamil Nadu',
      predictedVolume: 115000,
      recommendedStaff: 28,
      infrastructureNeeds: ['Systems'],
      capacityRisk: 'Low'
    },
    {
      district: 'Hyderabad',
      state: 'Telangana',
      predictedVolume: 108000,
      recommendedStaff: 26,
      infrastructureNeeds: ['Kiosks', 'Staff'],
      capacityRisk: 'Low'
    },
    {
      district: 'Pune',
      state: 'Maharashtra',
      predictedVolume: 95000,
      recommendedStaff: 24,
      infrastructureNeeds: ['Biometric'],
      capacityRisk: 'Low'
    },
    {
      district: 'Ahmedabad',
      state: 'Gujarat',
      predictedVolume: 88000,
      recommendedStaff: 22,
      infrastructureNeeds: ['Systems', 'Kiosks'],
      capacityRisk: 'Medium'
    }
  ];

  const trendDecompositionData = [
    { month: 'Jan', trend: 120000, seasonal: 125000, residual: 118000 },
    { month: 'Feb', trend: 125000, seasonal: 130000, residual: 122000 },
    { month: 'Mar', trend: 130000, seasonal: 145000, residual: 128000 },
    { month: 'Apr', trend: 135000, seasonal: 140000, residual: 132000 },
    { month: 'May', trend: 140000, seasonal: 135000, residual: 138000 },
    { month: 'Jun', trend: 145000, seasonal: 130000, residual: 142000 },
    { month: 'Jul', trend: 150000, seasonal: 135000, residual: 148000 },
    { month: 'Aug', trend: 155000, seasonal: 165000, residual: 152000 },
    { month: 'Sep', trend: 160000, seasonal: 170000, residual: 158000 },
    { month: 'Oct', trend: 165000, seasonal: 180000, residual: 162000 },
    { month: 'Nov', trend: 170000, seasonal: 175000, residual: 168000 },
    { month: 'Dec', trend: 175000, seasonal: 170000, residual: 172000 }
  ];

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <AlertNotification />
      <div className="pt-16">
        <Breadcrumb />
        
        <motion.main
          className="px-4 lg:px-6 py-6"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.3 }}
        >
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-4">
              <div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold font-heading text-foreground mb-2">
                  Predictive Intelligence
                </h1>
                <p className="text-sm md:text-base text-muted-foreground">
                  Advanced forecasting models and capacity planning for proactive resource allocation
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" iconName="RefreshCw" iconPosition="left">
                  Refresh Data
                </Button>
                <Button variant="default" iconName="Download" iconPosition="left">
                  Export Report
                </Button>
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 p-4 bg-card rounded-lg shadow-elevation-1 border border-border">
              <PredictionHorizonSelector
                selectedHorizon={selectedHorizon}
                onHorizonChange={setSelectedHorizon}
                horizonOptions={horizonOptions}
              />
              
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showConfidenceInterval}
                    onChange={(e) => setShowConfidenceInterval(e?.target?.checked)}
                    className="w-4 h-4 rounded border-input text-primary focus:ring-2 focus:ring-ring"
                  />
                  <span className="text-sm text-foreground">Confidence Interval</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showHistorical}
                    onChange={(e) => setShowHistorical(e?.target?.checked)}
                    className="w-4 h-4 rounded border-input text-primary focus:ring-2 focus:ring-ring"
                  />
                  <span className="text-sm text-foreground">Historical Data</span>
                </label>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Forecast Chart - 2 columns on desktop */}
            <div className="lg:col-span-2">
              <ForecastChart
                data={forecastData}
                confidenceInterval={showConfidenceInterval}
                showHistorical={showHistorical}
              />
            </div>

            {/* Model Metrics - 1 column on desktop */}
            <div>
              <ModelMetricsCard metrics={modelMetrics} />
            </div>
          </div>

          {/* Capacity Gauges */}
          <div className="mb-6">
            <h2 className="text-lg md:text-xl font-semibold font-heading text-foreground mb-4">
              Enrollment Center Capacity Utilization
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {capacityCenters?.map((center, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <CapacityGauge center={center} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Scenario Planning and Trend Decomposition */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <ScenarioPlanner
              scenarios={scenarios}
              activeScenario={activeScenario}
              onScenarioChange={setActiveScenario}
              onParameterChange={() => {}}
              onRunSimulation={() => {}}
            />
            <TrendDecomposition data={trendDecompositionData} />
          </div>

          {/* District Predictions Table */}
          <DistrictPredictionTable predictions={districtPredictions} />

          {/* Insights Panel */}
          <div className="mt-6 bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 border border-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                <Icon name="Lightbulb" size={20} color="var(--color-primary)" />
              </div>
              <div>
                <h3 className="text-base md:text-lg font-semibold font-heading text-foreground">
                  AI-Generated Insights
                </h3>
                <p className="text-sm text-muted-foreground">
                  Key recommendations based on predictive analysis
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
                <div className="flex items-start gap-3">
                  <Icon name="AlertTriangle" size={20} color="var(--color-warning)" className="flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-1">
                      Capacity Alert: Mumbai Central
                    </h4>
                    <p className="text-xs text-muted-foreground mb-2">
                      Predicted utilization of 95% in next 30 days. Recommend adding 2 additional kiosks and 5 staff members.
                    </p>
                    <span className="text-xs font-semibold text-warning">Impact Score: High</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
                <div className="flex items-start gap-3">
                  <Icon name="TrendingUp" size={20} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-1">
                      Optimization Opportunity
                    </h4>
                    <p className="text-xs text-muted-foreground mb-2">
                      Chennai and Hyderabad centers operating at 70% capacity. Consider resource reallocation to high-demand districts.
                    </p>
                    <span className="text-xs font-semibold text-success">Impact Score: Medium</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <div className="flex items-start gap-3">
                  <Icon name="Calendar" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-1">
                      Seasonal Pattern Detected
                    </h4>
                    <p className="text-xs text-muted-foreground mb-2">
                      Historical data shows 25% enrollment spike during festival season (Oct-Nov). Prepare capacity expansion plan.
                    </p>
                    <span className="text-xs font-semibold text-primary">Impact Score: High</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
                <div className="flex items-start gap-3">
                  <Icon name="Users" size={20} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-1">
                      Demographic Trend Analysis
                    </h4>
                    <p className="text-xs text-muted-foreground mb-2">
                      Youth enrollment (18-25 age group) increasing by 15% quarterly. Consider mobile enrollment units for colleges.
                    </p>
                    <span className="text-xs font-semibold text-accent">Impact Score: Medium</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.main>
      </div>
    </div>
  );
};

export default PredictiveIntelligence;