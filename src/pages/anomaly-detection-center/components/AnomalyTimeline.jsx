import React, { useState } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const AnomalyTimeline = ({ data }) => {
  const [selectedPoint, setSelectedPoint] = useState(null);

  const getColorByDeviation = (deviation) => {
    if (deviation >= 80) return '#DC2626';
    if (deviation >= 60) return '#F59E0B';
    if (deviation >= 40) return '#FBBF24';
    return '#10B981';
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg p-4 shadow-elevation-3">
          <h4 className="font-semibold font-heading text-sm mb-2">{data?.district}</h4>
          <div className="space-y-1 text-xs font-caption">
            <p className="flex items-center justify-between gap-4">
              <span className="text-muted-foreground">Deviation Score:</span>
              <span className="font-semibold">{data?.deviation}%</span>
            </p>
            <p className="flex items-center justify-between gap-4">
              <span className="text-muted-foreground">Confidence:</span>
              <span className="font-semibold">{data?.confidence}%</span>
            </p>
            <p className="flex items-center justify-between gap-4">
              <span className="text-muted-foreground">Time:</span>
              <span className="font-semibold">{data?.time}</span>
            </p>
            <p className="flex items-center justify-between gap-4">
              <span className="text-muted-foreground">Type:</span>
              <span className="font-semibold">{data?.type}</span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div>
          <h3 className="text-lg md:text-xl font-semibold font-heading text-foreground">
            Real-Time Anomaly Timeline
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Deviation scores across districts (Last 24 hours)
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="Activity" size={20} color="var(--color-primary)" />
          <span className="text-xs font-caption text-muted-foreground hidden sm:inline">
            Live Monitoring
          </span>
        </div>
      </div>
      <div className="w-full h-64 md:h-80 lg:h-96" aria-label="Anomaly Timeline Scatter Chart">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 10, bottom: 20, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis
              dataKey="hour"
              type="number"
              domain={[0, 24]}
              label={{ value: 'Hour of Day', position: 'insideBottom', offset: -10, style: { fill: 'var(--color-muted-foreground)', fontSize: 12 } }}
              tick={{ fill: 'var(--color-muted-foreground)', fontSize: 11 }}
            />
            <YAxis
              dataKey="deviation"
              type="number"
              domain={[0, 100]}
              label={{ value: 'Deviation Score (%)', angle: -90, position: 'insideLeft', style: { fill: 'var(--color-muted-foreground)', fontSize: 12 } }}
              tick={{ fill: 'var(--color-muted-foreground)', fontSize: 11 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Scatter
              data={data}
              onClick={(data) => setSelectedPoint(data)}
              cursor="pointer"
            >
              {data?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getColorByDeviation(entry?.deviation)} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4 mt-4 pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-error" />
          <span className="text-xs font-caption text-muted-foreground">Critical (&gt;80%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-warning" />
          <span className="text-xs font-caption text-muted-foreground">High (60-80%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-accent" />
          <span className="text-xs font-caption text-muted-foreground">Medium (40-60%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-success" />
          <span className="text-xs font-caption text-muted-foreground">Low (&lt;40%)</span>
        </div>
      </div>
    </div>
  );
};

export default AnomalyTimeline;