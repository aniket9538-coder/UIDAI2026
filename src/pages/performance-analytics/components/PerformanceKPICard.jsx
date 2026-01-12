import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const PerformanceKPICard = ({ 
  title, 
  value, 
  unit, 
  target, 
  trend, 
  trendValue, 
  iconName, 
  delay = 0 
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const targetAchievement = target ? Math.round((value / target) * 100) : null;
  const isPositiveTrend = trend === 'up';

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="card h-full"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
            <Icon name={iconName} size={24} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-sm font-caption text-muted-foreground">{title}</h3>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-bold font-heading text-foreground">
                {displayValue?.toLocaleString('en-IN')}
              </span>
              {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
            </div>
          </div>
        </div>
        
        {trendValue && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${
            isPositiveTrend ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
          }`}>
            <Icon name={isPositiveTrend ? 'TrendingUp' : 'TrendingDown'} size={14} />
            <span className="text-xs font-semibold">{trendValue}%</span>
          </div>
        )}
      </div>
      {targetAchievement !== null && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Target Achievement</span>
            <span className={`font-semibold ${
              targetAchievement >= 100 ? 'text-success' : 
              targetAchievement >= 80 ? 'text-warning' : 'text-error'
            }`}>
              {targetAchievement}%
            </span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(targetAchievement, 100)}%` }}
              transition={{ duration: 1.5, delay: delay + 0.5 }}
              className={`h-full rounded-full ${
                targetAchievement >= 100 ? 'bg-success' : 
                targetAchievement >= 80 ? 'bg-warning' : 'bg-error'
              }`}
            />
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default PerformanceKPICard;