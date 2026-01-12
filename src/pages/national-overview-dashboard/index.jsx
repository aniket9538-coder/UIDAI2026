import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import MainLayout from '../../components/layout/MainLayout';
import KPICard from './components/KPICard';
import IndiaMap from './components/IndiaMap';
import AlertFeed from './components/AlertFeed';
import TrendChart from './components/TrendChart';
import FilterControls from './components/FilterControls';

const NationalOverviewDashboard = () => {
  const navigate = useNavigate();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedLayer, setSelectedLayer] = useState('enrollment');

  const kpiData = [
    {
      title: "Total Enrollments",
      value: 138500000,
      change: "+2.4%",
      changeType: "increase",
      icon: "Users",
      iconColor: "var(--color-primary)",
      sparklineData: [120, 135, 128, 142, 138, 145, 150, 148, 155, 160, 158, 165]
    },
    {
      title: "Daily Updates",
      value: 2450000,
      change: "+5.8%",
      changeType: "increase",
      icon: "RefreshCw",
      iconColor: "var(--color-accent)",
      sparklineData: [200, 210, 205, 220, 215, 230, 225, 240, 235, 245, 250, 248]
    },
    {
      title: "Active Districts",
      value: 736,
      change: "+0.0%",
      changeType: "increase",
      icon: "MapPin",
      iconColor: "var(--color-success)",
      sparklineData: [730, 732, 733, 734, 735, 735, 736, 736, 736, 736, 736, 736]
    },
    {
      title: "Critical Alerts",
      value: 12,
      change: "-15.2%",
      changeType: "decrease",
      icon: "AlertTriangle",
      iconColor: "var(--color-error)",
      sparklineData: [18, 17, 16, 15, 14, 14, 13, 13, 12, 12, 12, 12]
    }
  ];

  const alertsData = [
    {
      id: 1,
      severity: "critical",
      title: "Unusual Enrollment Spike Detected",
      description: "Maharashtra district showing 300% increase in daily enrollments compared to 30-day average",
      location: "Mumbai, Maharashtra",
      timestamp: new Date(Date.now() - 300000),
      isNew: true
    },
    {
      id: 2,
      severity: "high",
      title: "System Response Time Alert",
      description: "Average response time exceeding 2 seconds threshold in North region enrollment centers",
      location: "Delhi Central, Delhi",
      timestamp: new Date(Date.now() - 600000),
      isNew: true
    },
    {
      id: 3,
      severity: "medium",
      title: "Biometric Update Pattern Change",
      description: "Significant shift in biometric update requests detected in Karnataka region",
      location: "Bangalore Urban, Karnataka",
      timestamp: new Date(Date.now() - 1200000),
      isNew: false
    },
    {
      id: 4,
      severity: "high",
      title: "Address Update Anomaly",
      description: "Unusual concentration of address change requests in specific postal codes",
      location: "Kolkata, West Bengal",
      timestamp: new Date(Date.now() - 1800000),
      isNew: false
    },
    {
      id: 5,
      severity: "medium",
      title: "Enrollment Center Capacity Alert",
      description: "Three centers approaching maximum daily capacity in Chennai district",
      location: "Chennai, Tamil Nadu",
      timestamp: new Date(Date.now() - 3600000),
      isNew: false
    },
    {
      id: 6,
      severity: "low",
      title: "Data Sync Delay",
      description: "Minor synchronization delay detected in Hyderabad region data pipeline",
      location: "Hyderabad, Telangana",
      timestamp: new Date(Date.now() - 7200000),
      isNew: false
    }
  ];

  const trendData = [
    { month: "Jan", enrollments: 11200000, updates: 1980000, biometric: 890000 },
    { month: "Feb", enrollments: 11450000, updates: 2050000, biometric: 920000 },
    { month: "Mar", enrollments: 11680000, updates: 2120000, biometric: 950000 },
    { month: "Apr", enrollments: 11520000, updates: 2080000, biometric: 930000 },
    { month: "May", enrollments: 11780000, updates: 2150000, biometric: 970000 },
    { month: "Jun", enrollments: 11920000, updates: 2200000, biometric: 990000 },
    { month: "Jul", enrollments: 11850000, updates: 2180000, biometric: 980000 },
    { month: "Aug", enrollments: 12100000, updates: 2250000, biometric: 1010000 },
    { month: "Sep", enrollments: 12050000, updates: 2230000, biometric: 1000000 },
    { month: "Oct", enrollments: 12280000, updates: 2300000, biometric: 1030000 },
    { month: "Nov", enrollments: 12150000, updates: 2270000, biometric: 1020000 },
    { month: "Dec", enrollments: 12350000, updates: 2320000, biometric: 1040000 }
  ];

  const handleFilterChange = (filters) => {
    console.log('Filters changed:', filters);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1500);
  };

  const handleDistrictClick = (district) => {
    console.log('District clicked:', district);
    navigate('/geospatial-analytics-hub', { state: { district } });
  };

  const handleAlertClick = (alert) => {
    console.log('Alert clicked:', alert);
    navigate('/anomaly-detection-center', { state: { alert } });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      console.log('Auto-refresh triggered');
    }, 900000);

    return () => clearInterval(interval);
  }, []);

  return (
    <MainLayout>
      <div className="min-h-screen bg-background">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-4 md:mb-6">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold font-heading text-foreground mb-2">
              National Overview Dashboard
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              Real-time strategic oversight of Aadhaar enrollment and update operations nationwide
            </p>
          </div>

          <FilterControls 
            onFilterChange={handleFilterChange}
            onRefresh={handleRefresh}
            isRefreshing={isRefreshing}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-4 md:mb-6">
            {kpiData?.map((kpi, index) => (
              <KPICard key={index} {...kpi} delay={index * 0.1} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-4 md:mb-6">
            <div className="lg:col-span-2">
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-medium text-muted-foreground">Map Layer:</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedLayer('enrollment')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-smooth ${
                        selectedLayer === 'enrollment' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
                      }`}
                    >
                      Enrollment Density
                    </button>
                    <button
                      onClick={() => setSelectedLayer('updates')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-smooth ${
                        selectedLayer === 'updates' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
                      }`}
                    >
                      Update Frequency
                    </button>
                    <button
                      onClick={() => setSelectedLayer('anomaly')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-smooth ${
                        selectedLayer === 'anomaly' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
                      }`}
                    >
                      Anomaly Zones
                    </button>
                  </div>
                </div>
              </div>
              <IndiaMap 
                selectedLayer={selectedLayer}
                onDistrictClick={handleDistrictClick}
              />
            </div>
            
            <div className="lg:col-span-1">
              <AlertFeed 
                alerts={alertsData}
                onAlertClick={handleAlertClick}
              />
            </div>
          </div>

          <TrendChart 
            data={trendData}
            title="National Enrollment Velocity"
            description="Monthly trends with demographic breakdowns and comparative analysis"
          />
        </motion.div>
      </div>
    </MainLayout>
  );
};

export default NationalOverviewDashboard;