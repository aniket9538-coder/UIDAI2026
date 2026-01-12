import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PerformanceChart = () => {
  const [selectedMetric, setSelectedMetric] = useState('throughput');
  const [timeRange, setTimeRange] = useState('7days');

  const chartData = [
    { date: '01 Jan', throughput: 4200, efficiency: 87, queueTime: 12 },
    { date: '02 Jan', throughput: 4500, efficiency: 89, queueTime: 11 },
    { date: '03 Jan', throughput: 4100, efficiency: 85, queueTime: 14 },
    { date: '04 Jan', throughput: 4800, efficiency: 92, queueTime: 9 },
    { date: '05 Jan', throughput: 4600, efficiency: 90, queueTime: 10 },
    { date: '06 Jan', throughput: 5000, efficiency: 94, queueTime: 8 },
    { date: '07 Jan', throughput: 4900, efficiency: 93, queueTime: 9 }
  ];

  const metrics = [
    { id: 'throughput', label: 'Throughput', icon: 'Activity' },
    { id: 'efficiency', label: 'Efficiency', icon: 'Zap' },
    { id: 'queueTime', label: 'Queue Time', icon: 'Clock' }
  ];

  const timeRanges = [
    { id: '7days', label: '7 Days' },
    { id: '30days', label: '30 Days' },
    { id: '90days', label: '90 Days' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-elevation-3">
          <p className="text-sm font-semibold text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center justify-between gap-4 text-xs">
              <span className="text-muted-foreground">{entry?.name}:</span>
              <span className="font-semibold" style={{ color: entry?.color }}>
                {entry?.value?.toLocaleString('en-IN')}
                {entry?.name === 'Efficiency' ? '%' : entry?.name === 'Queue Time' ? ' min' : ''}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="card"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-semibold font-heading text-foreground">
            Performance Trends
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Daily operational metrics and efficiency analysis
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
            {metrics?.map((metric) => (
              <button
                key={metric?.id}
                onClick={() => setSelectedMetric(metric?.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-smooth ${
                  selectedMetric === metric?.id
                    ? 'bg-primary text-primary-foreground shadow-elevation-1'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={metric?.icon} size={14} />
                <span className="hidden sm:inline">{metric?.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
            {timeRanges?.map((range) => (
              <button
                key={range?.id}
                onClick={() => setTimeRange(range?.id)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-smooth ${
                  timeRange === range?.id
                    ? 'bg-card text-foreground shadow-elevation-1'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {range?.label}
              </button>
            ))}
          </div>

          <Button variant="ghost" size="icon">
            <Icon name="Download" size={18} />
          </Button>
        </div>
      </div>
      <div className="w-full h-80" aria-label="Performance Trends Chart">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="date" 
              stroke="var(--color-muted-foreground)"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              yAxisId="left"
              stroke="var(--color-muted-foreground)"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              yAxisId="right"
              orientation="right"
              stroke="var(--color-muted-foreground)"
              style={{ fontSize: '12px' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ fontSize: '12px' }}
              iconType="circle"
            />
            <Bar 
              yAxisId="left"
              dataKey="throughput" 
              fill="var(--color-primary)" 
              name="Daily Throughput"
              radius={[8, 8, 0, 0]}
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="efficiency" 
              stroke="var(--color-success)" 
              strokeWidth={2}
              name="Efficiency"
              dot={{ r: 4 }}
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="queueTime" 
              stroke="var(--color-warning)" 
              strokeWidth={2}
              name="Queue Time"
              dot={{ r: 4 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default PerformanceChart;