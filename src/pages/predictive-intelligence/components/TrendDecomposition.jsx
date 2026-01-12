import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const TrendDecomposition = ({ data }) => {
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
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 border border-border">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base md:text-lg font-semibold font-heading text-foreground">
            Trend Decomposition Analysis
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Seasonal patterns and underlying trends
          </p>
        </div>
        <Icon name="TrendingUp" size={20} color="var(--color-primary)" />
      </div>
      <div className="w-full h-64 md:h-80" aria-label="Trend Decomposition Chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="month" 
              stroke="var(--color-muted-foreground)"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              style={{ fontSize: '12px' }}
              tickFormatter={(value) => `${(value / 1000)?.toFixed(0)}K`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ fontSize: '12px' }}
              iconType="circle"
            />
            <Line
              type="monotone"
              dataKey="trend"
              stroke="var(--color-primary)"
              strokeWidth={3}
              dot={false}
              name="Underlying Trend"
            />
            <Line
              type="monotone"
              dataKey="seasonal"
              stroke="var(--color-accent)"
              strokeWidth={2}
              dot={false}
              name="Seasonal Pattern"
            />
            <Line
              type="monotone"
              dataKey="residual"
              stroke="var(--color-secondary)"
              strokeWidth={1}
              strokeDasharray="5 5"
              dot={false}
              name="Residual"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        <div className="p-3 bg-muted rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-xs font-semibold text-foreground">Trend Component</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Long-term directional movement showing steady growth pattern
          </p>
        </div>
        <div className="p-3 bg-muted rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-accent" />
            <span className="text-xs font-semibold text-foreground">Seasonal Pattern</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Recurring patterns with peaks during festival seasons
          </p>
        </div>
        <div className="p-3 bg-muted rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-secondary" />
            <span className="text-xs font-semibold text-foreground">Residual Noise</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Random variations and unexplained fluctuations
          </p>
        </div>
      </div>
    </div>
  );
};

export default TrendDecomposition;