import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EnrollmentCenterDetails = ({ district, onClose }) => {
  if (!district) return null;

  const enrollmentCenters = [
    {
      id: 'EC001',
      name: 'Central Enrollment Hub',
      address: 'Sector 15, Main Road',
      capacity: 500,
      currentLoad: 425,
      status: 'operational',
      operatingHours: '09:00 AM - 06:00 PM',
      staff: 12,
      avgWaitTime: '15 mins',
      todayEnrollments: 342
    },
    {
      id: 'EC002',
      name: 'North District Center',
      address: 'Block A, Industrial Area',
      capacity: 350,
      currentLoad: 298,
      status: 'operational',
      operatingHours: '09:00 AM - 06:00 PM',
      staff: 9,
      avgWaitTime: '12 mins',
      todayEnrollments: 256
    },
    {
      id: 'EC003',
      name: 'South Regional Office',
      address: 'Phase 2, Commercial Complex',
      capacity: 400,
      currentLoad: 380,
      status: 'high-load',
      operatingHours: '09:00 AM - 07:00 PM',
      staff: 10,
      avgWaitTime: '22 mins',
      todayEnrollments: 318
    },
    {
      id: 'EC004',
      name: 'East Zone Facility',
      address: 'Market Street, Zone 4',
      capacity: 300,
      currentLoad: 145,
      status: 'operational',
      operatingHours: '10:00 AM - 05:00 PM',
      staff: 7,
      avgWaitTime: '8 mins',
      todayEnrollments: 124
    },
    {
      id: 'EC005',
      name: 'West District Hub',
      address: 'Highway Road, Sector 22',
      capacity: 450,
      currentLoad: 89,
      status: 'maintenance',
      operatingHours: 'Temporarily Closed',
      staff: 11,
      avgWaitTime: 'N/A',
      todayEnrollments: 0
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational': return 'bg-success text-success-foreground';
      case 'high-load': return 'bg-warning text-warning-foreground';
      case 'maintenance': return 'bg-error text-error-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getUtilizationColor = (utilization) => {
    if (utilization >= 90) return 'text-error';
    if (utilization >= 75) return 'text-warning';
    if (utilization >= 50) return 'text-accent';
    return 'text-success';
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-3 border border-border overflow-hidden">
      <div className="p-4 bg-muted border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold font-heading text-base text-foreground mb-1">
              Enrollment Centers - {district?.name}
            </h3>
            <p className="text-sm font-caption text-muted-foreground">
              {enrollmentCenters?.length} centers | {district?.state}
            </p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>
      </div>
      <div className="p-4 space-y-4 max-h-[500px] overflow-y-auto scrollbar-custom">
        {enrollmentCenters?.map((center) => {
          const utilization = Math.round((center?.currentLoad / center?.capacity) * 100);
          
          return (
            <div
              key={center?.id}
              className="p-4 rounded-lg border border-border hover:shadow-elevation-1 transition-smooth"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold font-heading text-sm text-foreground">
                      {center?.name}
                    </h4>
                    <span className={`px-2 py-0.5 rounded text-xs font-caption font-medium ${getStatusColor(center?.status)}`}>
                      {center?.status?.replace('-', ' ')?.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-xs font-caption text-muted-foreground flex items-center gap-1">
                    <Icon name="MapPin" size={12} />
                    {center?.address}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                <div>
                  <span className="text-xs font-caption text-muted-foreground block mb-1">
                    Capacity
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    {center?.capacity}
                  </span>
                </div>
                <div>
                  <span className="text-xs font-caption text-muted-foreground block mb-1">
                    Current Load
                  </span>
                  <span className={`text-sm font-semibold ${getUtilizationColor(utilization)}`}>
                    {center?.currentLoad} ({utilization}%)
                  </span>
                </div>
                <div>
                  <span className="text-xs font-caption text-muted-foreground block mb-1">
                    Staff
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    {center?.staff} members
                  </span>
                </div>
                <div>
                  <span className="text-xs font-caption text-muted-foreground block mb-1">
                    Avg Wait
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    {center?.avgWaitTime}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-xs font-caption text-muted-foreground">
                    <Icon name="Clock" size={14} />
                    {center?.operatingHours}
                  </div>
                  <div className="flex items-center gap-1 text-xs font-caption text-muted-foreground">
                    <Icon name="Users" size={14} />
                    {center?.todayEnrollments} today
                  </div>
                </div>
                <Button variant="outline" size="sm" iconName="ExternalLink" iconPosition="right">
                  View Details
                </Button>
              </div>
              {center?.status === 'operational' && utilization < 100 && (
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs font-caption mb-1">
                    <span className="text-muted-foreground">Utilization</span>
                    <span className={`font-semibold ${getUtilizationColor(utilization)}`}>
                      {utilization}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-smooth ${
                        utilization >= 90 ? 'bg-error' :
                        utilization >= 75 ? 'bg-warning' :
                        utilization >= 50 ? 'bg-accent': 'bg-success'
                      }`}
                      style={{ width: `${utilization}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EnrollmentCenterDetails;