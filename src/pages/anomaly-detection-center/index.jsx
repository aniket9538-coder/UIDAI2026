import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import MainLayout from '../../components/layout/MainLayout';
import AlertBanner from './components/AlertBanner';
import AnomalyTimeline from './components/AnomalyTimeline';
import AlertQueue from './components/AlertQueue';
import InvestigationPanel from './components/InvestigationPanel';
import FilterPanel from './components/FilterPanel';
import ConfidenceIndicator from './components/ConfidenceIndicator';
import Icon from '../../components/AppIcon';

const AnomalyDetectionCenter = () => {
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [filters, setFilters] = useState({});

  const criticalAlerts = [
    {
      id: 'ALT-2026-001',
      severity: 'critical',
      title: 'Unusual Enrollment Spike Detected',
      description: 'Maharashtra district showing 340% increase in enrollment requests within 2-hour window',
      location: 'Mumbai, Maharashtra',
      timestamp: '2 minutes ago',
      confidence: 94
    }
  ];

  const timelineData = [
    { hour: 2, deviation: 85, district: 'Mumbai', confidence: 94, time: '02:00', type: 'Enrollment Spike' },
    { hour: 4, deviation: 72, district: 'Pune', confidence: 88, time: '04:00', type: 'Update Irregularity' },
    { hour: 6, deviation: 45, district: 'Nagpur', confidence: 76, time: '06:00', type: 'Geographic Clustering' },
    { hour: 8, deviation: 91, district: 'Thane', confidence: 96, time: '08:00', type: 'Enrollment Spike' },
    { hour: 10, deviation: 38, district: 'Nashik', confidence: 71, time: '10:00', type: 'System Performance' },
    { hour: 12, deviation: 67, district: 'Aurangabad', confidence: 82, time: '12:00', type: 'Update Irregularity' },
    { hour: 14, deviation: 54, district: 'Solapur', confidence: 79, time: '14:00', type: 'Geographic Clustering' },
    { hour: 16, deviation: 88, district: 'Kolhapur', confidence: 93, time: '16:00', type: 'Enrollment Spike' },
    { hour: 18, deviation: 42, district: 'Amravati', confidence: 74, time: '18:00', type: 'System Performance' },
    { hour: 20, deviation: 76, district: 'Nanded', confidence: 86, time: '20:00', type: 'Update Irregularity' },
    { hour: 22, deviation: 61, district: 'Latur', confidence: 81, time: '22:00', type: 'Geographic Clustering' },
    { hour: 23, deviation: 94, district: 'Jalgaon', confidence: 97, time: '23:00', type: 'Enrollment Spike' }
  ];

  const alertQueueData = [
    {
      id: 'ALT-2026-001',
      severity: 'critical',
      category: 'enrollment_spike',
      title: 'Unusual Enrollment Spike in Mumbai',
      description: 'Detected 340% increase in enrollment requests within 2-hour window. Pattern suggests coordinated activity.',
      location: 'Mumbai, Maharashtra',
      timestamp: '2 mins ago',
      confidence: 94,
      affectedCount: 12450,
      duration: '2h 15m',
      mapLat: 19.0760,
      mapLng: 72.8777,
      aiInsights: `Advanced pattern recognition algorithms have identified an unprecedented surge in Aadhaar enrollment requests originating from Mumbai district. The spike exhibits characteristics inconsistent with normal demographic patterns, including:\n\n1. Temporal Clustering: 85% of requests concentrated within a 2-hour window\n2. Geographic Concentration: 72% originating from 3 specific enrollment centers\n3. Demographic Anomaly: Age distribution skewed towards 18-25 demographic (68% vs. normal 22%)\n4. Request Velocity: 15x higher than historical baseline for this time period\n\nThe system's ensemble model (combining LSTM, Random Forest, and Isolation Forest algorithms) has assigned a 94% confidence score to this anomaly classification.`,
      contributingFactors: [
        {
          title: 'Temporal Concentration',description: 'Abnormal clustering of requests within narrow time window',
          impact: 92
        },
        {
          title: 'Geographic Clustering',description: 'Disproportionate activity from limited enrollment centers',
          impact: 78
        },
        {
          title: 'Demographic Skew',description: 'Unusual age distribution pattern in enrollment requests',
          impact: 65
        },
        {
          title: 'Velocity Anomaly',description: 'Request rate significantly exceeds historical patterns',
          impact: 88
        }
      ],
      transactions: [
        { id: 'TXN-89234-A', type: 'New Enrollment', timestamp: '06/01/2026 14:23', riskScore: 87 },
        { id: 'TXN-89235-B', type: 'New Enrollment', timestamp: '06/01/2026 14:24', riskScore: 91 },
        { id: 'TXN-89236-C', type: 'New Enrollment', timestamp: '06/01/2026 14:25', riskScore: 84 },
        { id: 'TXN-89237-D', type: 'New Enrollment', timestamp: '06/01/2026 14:26', riskScore: 89 },
        { id: 'TXN-89238-E', type: 'New Enrollment', timestamp: '06/01/2026 14:27', riskScore: 93 }
      ],
      recommendations: [
        {
          action: 'Immediate Center Inspection',description: 'Deploy field verification team to top 3 enrollment centers showing anomalous activity',priority: 'Critical',impact: 'High'
        },
        {
          action: 'Enhanced Biometric Verification',description: 'Implement additional biometric cross-checks for enrollments from affected centers',priority: 'High',impact: 'High'
        },
        {
          action: 'Transaction Audit',description: 'Conduct detailed audit of all transactions within the anomaly window',priority: 'High',impact: 'Medium'
        },
        {
          action: 'Pattern Monitoring',description: 'Establish continuous monitoring for similar patterns in adjacent districts',priority: 'Medium',impact: 'Medium'
        }
      ]
    },
    {
      id: 'ALT-2026-002',severity: 'high',category: 'update_irregularity',title: 'Biometric Update Pattern Anomaly',description: 'Unusual frequency of biometric updates detected in Bangalore Urban district',location: 'Bangalore, Karnataka',timestamp: '15 mins ago',confidence: 87,affectedCount: 8920,duration: '4h 30m',
      mapLat: 12.9716,
      mapLng: 77.5946,
      aiInsights: `Machine learning analysis has identified irregular patterns in biometric update requests from Bangalore Urban district. Key anomalies include repeated update attempts from same individuals and coordinated timing patterns suggesting potential system exploitation.`,
      contributingFactors: [
        {
          title: 'Repeat Update Attempts',description: 'Multiple biometric update requests from same Aadhaar numbers',
          impact: 85
        },
        {
          title: 'Timing Coordination',description: 'Synchronized update requests suggesting coordinated activity',
          impact: 72
        }
      ],
      transactions: [
        { id: 'TXN-78901-F', type: 'Biometric Update', timestamp: '06/01/2026 10:15', riskScore: 82 },
        { id: 'TXN-78902-G', type: 'Biometric Update', timestamp: '06/01/2026 10:18', riskScore: 79 }
      ],
      recommendations: [
        {
          action: 'Update Request Throttling',description: 'Implement rate limiting for biometric update requests',priority: 'High',impact: 'High'
        },
        {
          action: 'Identity Verification',description: 'Enhanced verification for repeat update attempts',priority: 'Medium',impact: 'Medium'
        }
      ]
    },
    {
      id: 'ALT-2026-003',severity: 'high',category: 'geographic_clustering',title: 'Address Update Clustering Detected',description: 'Concentrated address change requests in specific geographic zones',location: 'Chennai, Tamil Nadu',timestamp: '28 mins ago',confidence: 81,affectedCount: 6750,duration: '3h 45m',
      mapLat: 13.0827,
      mapLng: 80.2707,
      aiInsights: `Geospatial analysis reveals unusual clustering of address update requests within specific postal codes in Chennai. Pattern analysis suggests potential coordinated migration reporting or fraudulent address changes.`,
      contributingFactors: [
        {
          title: 'Postal Code Concentration',description: 'Disproportionate updates to limited postal code ranges',
          impact: 79
        }
      ],
      transactions: [
        { id: 'TXN-67890-H', type: 'Address Update', timestamp: '06/01/2026 11:30', riskScore: 76 }
      ],
      recommendations: [
        {
          action: 'Address Verification',description: 'Cross-verify address changes with postal service data',priority: 'High',impact: 'Medium'
        }
      ]
    },
    {
      id: 'ALT-2026-004',severity: 'medium',category: 'system_performance',title: 'Response Time Degradation',description: 'System response times exceeding threshold in North region centers',location: 'Delhi NCR',timestamp: '45 mins ago',confidence: 76,affectedCount: 4200,duration: '1h 20m',
      mapLat: 28.7041,
      mapLng: 77.1025,
      aiInsights: `Performance monitoring systems have detected degraded response times across multiple enrollment centers in Delhi NCR region. Analysis indicates potential infrastructure bottlenecks or increased load conditions.`,
      contributingFactors: [
        {
          title: 'Server Load',description: 'Elevated server utilization during peak hours',
          impact: 68
        }
      ],
      transactions: [],
      recommendations: [
        {
          action: 'Infrastructure Scaling',description: 'Deploy additional server capacity to affected region',priority: 'Medium',impact: 'High'
        }
      ]
    }
  ];

  const savedPresets = [
    {
      id: 'preset-1',
      name: 'Critical Only',
      filters: {
        anomalyType: [],
        severity: ['critical'],
        location: '',
        dateRange: 'last_24h',
        confidenceMin: 80
      }
    },
    {
      id: 'preset-2',
      name: 'Enrollment Issues',
      filters: {
        anomalyType: ['enrollment_spike'],
        severity: ['critical', 'high'],
        location: '',
        dateRange: 'last_24h',
        confidenceMin: 70
      }
    },
    {
      id: 'preset-3',
      name: 'Maharashtra Focus',
      filters: {
        anomalyType: [],
        severity: [],
        location: 'maharashtra',
        dateRange: 'last_7d',
        confidenceMin: 50
      }
    }
  ];

  useEffect(() => {
    const audio = new Audio();
    const playNotification = () => {
      audio?.play()?.catch(() => {});
    };

    const interval = setInterval(() => {
      if (criticalAlerts?.length > 0) {
        playNotification();
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [criticalAlerts]);

  const handleAcknowledge = (alertId) => {
    console.log('Acknowledged alert:', alertId);
  };

  const handleEscalate = (alertId) => {
    console.log('Escalated alert:', alertId);
  };

  const handleInvestigate = (alertId) => {
    const alert = alertQueueData?.find(a => a?.id === alertId);
    setSelectedAlert(alert);
  };

  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
    console.log('Applied filters:', newFilters);
  };

  return (
    <>
      <Helmet>
        <title>Anomaly Detection Center | Aadhaar Intelligence Dashboard</title>
        <meta name="description" content="Real-time anomaly detection and monitoring for Aadhaar enrollment and update activities with AI-powered insights" />
      </Helmet>
      <MainLayout>
        <div className="space-y-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold font-heading text-foreground">
                Anomaly Detection Center
              </h1>
              <p className="text-sm md:text-base text-muted-foreground mt-2">
                Real-time monitoring and AI-powered anomaly identification
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-success/10 border border-success/20">
                <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm font-caption text-success font-semibold">
                  Live Monitoring
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-card border border-border">
                <Icon name="Clock" size={16} color="var(--color-muted-foreground)" />
                <span className="text-sm font-caption text-muted-foreground">
                  Last sync: Just now
                </span>
              </div>
            </div>
          </div>

          <AlertBanner
            criticalAlerts={criticalAlerts}
            onAcknowledge={handleAcknowledge}
            onEscalate={handleEscalate}
          />

          <FilterPanel
            onApplyFilters={handleApplyFilters}
            savedPresets={savedPresets}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-6">
              <AnomalyTimeline data={timelineData} />
              <InvestigationPanel selectedAlert={selectedAlert} />
            </div>

            <div className="lg:col-span-4">
              <AlertQueue
                alerts={alertQueueData}
                onInvestigate={handleInvestigate}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold font-heading text-foreground">
                  Detection Accuracy
                </h4>
                <Icon name="Target" size={18} color="var(--color-primary)" />
              </div>
              <div className="flex items-center justify-center">
                <ConfidenceIndicator confidence={92} size="default" />
              </div>
            </div>

            <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold font-heading text-foreground">
                  Active Alerts
                </h4>
                <Icon name="Bell" size={18} color="var(--color-error)" />
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-2">
                  {alertQueueData?.length}
                </p>
                <p className="text-sm text-muted-foreground">
                  Requiring attention
                </p>
              </div>
            </div>

            <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold font-heading text-foreground">
                  False Positive Rate
                </h4>
                <Icon name="TrendingDown" size={18} color="var(--color-success)" />
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold font-heading text-success mb-2">
                  3.2%
                </p>
                <p className="text-sm text-muted-foreground">
                  Below target threshold
                </p>
              </div>
            </div>

            <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold font-heading text-foreground">
                  Avg Response Time
                </h4>
                <Icon name="Zap" size={18} color="var(--color-accent)" />
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-2">
                  2.4m
                </p>
                <p className="text-sm text-muted-foreground">
                  Alert to action
                </p>
              </div>
            </div>
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default AnomalyDetectionCenter;