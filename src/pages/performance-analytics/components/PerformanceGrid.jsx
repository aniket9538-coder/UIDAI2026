import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const PerformanceGrid = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'score', direction: 'desc' });

  const centerData = [
    {
      id: 1,
      centerName: "Delhi Central Hub",
      centerCode: "DL-001",
      state: "Delhi",
      district: "Central Delhi",
      score: 96,
      queueTime: 8,
      processingRate: 94,
      biometricSuccess: 98,
      satisfaction: 4.8,
      status: "excellent"
    },
    {
      id: 2,
      centerName: "Mumbai West Center",
      centerCode: "MH-045",
      state: "Maharashtra",
      district: "Mumbai Suburban",
      score: 94,
      queueTime: 9,
      processingRate: 92,
      biometricSuccess: 97,
      satisfaction: 4.7,
      status: "excellent"
    },
    {
      id: 3,
      centerName: "Bangalore Tech Park",
      centerCode: "KA-023",
      state: "Karnataka",
      district: "Bangalore Urban",
      score: 92,
      queueTime: 10,
      processingRate: 91,
      biometricSuccess: 96,
      satisfaction: 4.6,
      status: "excellent"
    },
    {
      id: 4,
      centerName: "Kolkata Salt Lake",
      centerCode: "WB-089",
      state: "West Bengal",
      district: "North 24 Parganas",
      score: 85,
      queueTime: 12,
      processingRate: 87,
      biometricSuccess: 94,
      satisfaction: 4.3,
      status: "good"
    },
    {
      id: 5,
      centerName: "Jaipur Pink City",
      centerCode: "RJ-034",
      state: "Rajasthan",
      district: "Jaipur",
      score: 82,
      queueTime: 14,
      processingRate: 85,
      biometricSuccess: 92,
      satisfaction: 4.1,
      status: "good"
    },
    {
      id: 6,
      centerName: "Lucknow Gomti Nagar",
      centerCode: "UP-156",
      state: "Uttar Pradesh",
      district: "Lucknow",
      score: 78,
      queueTime: 16,
      processingRate: 82,
      biometricSuccess: 90,
      satisfaction: 3.9,
      status: "average"
    },
    {
      id: 7,
      centerName: "Patna Gandhi Maidan",
      centerCode: "BR-078",
      state: "Bihar",
      district: "Patna",
      score: 72,
      queueTime: 18,
      processingRate: 78,
      biometricSuccess: 87,
      satisfaction: 3.6,
      status: "needs-attention"
    }
  ];

  const getStatusBadge = (status) => {
    const badges = {
      excellent: { label: 'Excellent', color: 'bg-success text-success-foreground' },
      good: { label: 'Good', color: 'bg-primary text-primary-foreground' },
      average: { label: 'Average', color: 'bg-warning text-warning-foreground' },
      'needs-attention': { label: 'Needs Attention', color: 'bg-error text-error-foreground' }
    };
    return badges?.[status] || badges?.average;
  };

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig?.key === key && sortConfig?.direction === 'asc' ? 'desc' : 'asc'
    });
  };

  const filteredData = centerData?.filter(center => 
      center?.centerName?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      center?.centerCode?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      center?.state?.toLowerCase()?.includes(searchQuery?.toLowerCase())
    )?.sort((a, b) => {
      const aValue = a?.[sortConfig?.key];
      const bValue = b?.[sortConfig?.key];
      const direction = sortConfig?.direction === 'asc' ? 1 : -1;
      return aValue > bValue ? direction : -direction;
    });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="card"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-semibold font-heading text-foreground">
            Center Performance Details
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Comprehensive operational metrics across all centers
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="w-full sm:w-64">
            <Input
              type="search"
              placeholder="Search centers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
            />
          </div>
          <Button variant="outline" iconName="Filter" iconPosition="left">
            Filter
          </Button>
          <Button variant="ghost" size="icon">
            <Icon name="Download" size={18} />
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto scrollbar-custom">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('centerName')}
                  className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-smooth"
                >
                  Center Details
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-center py-3 px-4">
                <button
                  onClick={() => handleSort('score')}
                  className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-smooth mx-auto"
                >
                  Score
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-center py-3 px-4">
                <button
                  onClick={() => handleSort('queueTime')}
                  className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-smooth mx-auto"
                >
                  Queue Time
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-center py-3 px-4">
                <button
                  onClick={() => handleSort('processingRate')}
                  className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-smooth mx-auto"
                >
                  Processing
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-center py-3 px-4">
                <button
                  onClick={() => handleSort('biometricSuccess')}
                  className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-smooth mx-auto"
                >
                  Biometric
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-center py-3 px-4">
                <button
                  onClick={() => handleSort('satisfaction')}
                  className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-smooth mx-auto"
                >
                  Satisfaction
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-center py-3 px-4">
                <span className="text-sm font-semibold text-muted-foreground">Status</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredData?.map((center, index) => {
              const statusBadge = getStatusBadge(center?.status);
              return (
                <motion.tr
                  key={center?.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="border-b border-border hover:bg-muted/50 transition-smooth"
                >
                  <td className="py-4 px-4">
                    <div>
                      <p className="text-sm font-semibold text-foreground">{center?.centerName}</p>
                      <p className="text-xs text-muted-foreground">
                        {center?.centerCode} • {center?.district}, {center?.state}
                      </p>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="text-sm font-semibold text-foreground">{center?.score}</span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className={`text-sm font-semibold ${
                      center?.queueTime <= 10 ? 'text-success' :
                      center?.queueTime <= 15 ? 'text-warning' : 'text-error'
                    }`}>
                      {center?.queueTime} min
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="text-sm font-semibold text-foreground">{center?.processingRate}%</span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="text-sm font-semibold text-foreground">{center?.biometricSuccess}%</span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Icon name="Star" size={14} color="var(--color-warning)" />
                      <span className="text-sm font-semibold text-foreground">{center?.satisfaction}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-semibold ${statusBadge?.color}`}>
                      {statusBadge?.label}
                    </span>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {filteredData?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Search" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <p className="text-muted-foreground">No centers found matching your search</p>
        </div>
      )}
    </motion.div>
  );
};

export default PerformanceGrid;