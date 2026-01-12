import React, { useState } from 'react';

import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const TrendChart = ({ data, title, description }) => {
  const [chartType, setChartType] = useState('line');
  const [selectedMetric, setSelectedMetric] = useState('all');

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card rounded-lg shadow-elevation-3 p-3 border border-border">
          <p className="text-sm font-semibold text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center justify-between gap-4 mb-1">
              <span className="text-xs text-muted-foreground">{entry?.name}:</span>
              <span className="text-xs font-medium text-foreground">
                {entry?.value?.toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card bg-card">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4 md:mb-6">
        <div>
          <h3 className="text-lg md:text-xl lg:text-2xl font-semibold font-heading text-foreground">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {description}
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-muted">
            <button
              onClick={() => setChartType('line')}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-smooth ${
                chartType === 'line' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name="TrendingUp" size={14} className="inline mr-1" />
              Line
            </button>
            <button
              onClick={() => setChartType('area')}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-smooth ${
                chartType === 'area' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name="BarChart3" size={14} className="inline mr-1" />
              Area
            </button>
          </div>

          <select
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e?.target?.value)}
            className="px-3 py-1.5 rounded-lg bg-muted text-xs font-medium text-foreground border-0 focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All Metrics</option>
            <option value="enrollments">Enrollments Only</option>
            <option value="updates">Updates Only</option>
            <option value="biometric">Biometric Only</option>
          </select>
        </div>
      </div>
      <div className="w-full h-64 md:h-80 lg:h-96" aria-label="National Enrollment Trends Chart">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'line' ? (
            <LineChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="month" 
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: '12px' }}
                tickFormatter={(value) => `${(value / 100000)?.toFixed(1)}L`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                wrapperStyle={{ fontSize: '12px' }}
                iconType="circle"
              />
              {(selectedMetric === 'all' || selectedMetric === 'enrollments') && (
                <Line 
                  type="monotone" 
                  dataKey="enrollments" 
                  stroke="var(--color-primary)" 
                  strokeWidth={2}
                  dot={{ fill: 'var(--color-primary)', r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Enrollments"
                />
              )}
              {(selectedMetric === 'all' || selectedMetric === 'updates') && (
                <Line 
                  type="monotone" 
                  dataKey="updates" 
                  stroke="var(--color-accent)" 
                  strokeWidth={2}
                  dot={{ fill: 'var(--color-accent)', r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Updates"
                />
              )}
              {(selectedMetric === 'all' || selectedMetric === 'biometric') && (
                <Line 
                  type="monotone" 
                  dataKey="biometric" 
                  stroke="var(--color-success)" 
                  strokeWidth={2}
                  dot={{ fill: 'var(--color-success)', r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Biometric Updates"
                />
              )}
            </LineChart>
          ) : (
            <AreaChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="month" 
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: '12px' }}
                tickFormatter={(value) => `${(value / 100000)?.toFixed(1)}L`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                wrapperStyle={{ fontSize: '12px' }}
                iconType="circle"
              />
              {(selectedMetric === 'all' || selectedMetric === 'enrollments') && (
                <Area 
                  type="monotone" 
                  dataKey="enrollments" 
                  stroke="var(--color-primary)" 
                  fill="var(--color-primary)"
                  fillOpacity={0.3}
                  name="Enrollments"
                />
              )}
              {(selectedMetric === 'all' || selectedMetric === 'updates') && (
                <Area 
                  type="monotone" 
                  dataKey="updates" 
                  stroke="var(--color-accent)" 
                  fill="var(--color-accent)"
                  fillOpacity={0.3}
                  name="Updates"
                />
              )}
              {(selectedMetric === 'all' || selectedMetric === 'biometric') && (
                <Area 
                  type="monotone" 
                  dataKey="biometric" 
                  stroke="var(--color-success)" 
                  fill="var(--color-success)"
                  fillOpacity={0.3}
                  name="Biometric Updates"
                />
              )}
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
      <div className="mt-4 md:mt-6 grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
        <div className="p-3 md:p-4 rounded-lg bg-muted">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-xs font-caption text-muted-foreground">Avg. Daily Enrollments</span>
          </div>
          <p className="text-lg md:text-xl font-semibold font-heading text-foreground">
            {(data?.reduce((sum, item) => sum + item?.enrollments, 0) / data?.length)?.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </p>
        </div>
        
        <div className="p-3 md:p-4 rounded-lg bg-muted">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-accent" />
            <span className="text-xs font-caption text-muted-foreground">Avg. Daily Updates</span>
          </div>
          <p className="text-lg md:text-xl font-semibold font-heading text-foreground">
            {(data?.reduce((sum, item) => sum + item?.updates, 0) / data?.length)?.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </p>
        </div>
        
        <div className="p-3 md:p-4 rounded-lg bg-muted">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-success" />
            <span className="text-xs font-caption text-muted-foreground">Avg. Biometric Updates</span>
          </div>
          <p className="text-lg md:text-xl font-semibold font-heading text-foreground">
            {(data?.reduce((sum, item) => sum + item?.biometric, 0) / data?.length)?.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TrendChart;