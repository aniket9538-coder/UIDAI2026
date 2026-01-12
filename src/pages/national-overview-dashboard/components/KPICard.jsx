import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const KPICard = ({ title, value, change, changeType, icon, iconColor, sparklineData, delay = 0 }) => {
  const [displayValue, setDisplayValue] = useState(0);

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

  const formatNumber = (num) => {
    if (num >= 10000000) return `${(num / 10000000)?.toFixed(2)}Cr`;
    if (num >= 100000) return `${(num / 100000)?.toFixed(2)}L`;
    if (num >= 1000) return `${(num / 1000)?.toFixed(2)}K`;
    return num?.toLocaleString('en-IN');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="card bg-card hover:shadow-elevation-3 transition-smooth"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-sm font-caption text-muted-foreground mb-1">{title}</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-foreground">
            {formatNumber(displayValue)}
          </h2>
        </div>
        <div 
          className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-lg"
          style={{ backgroundColor: `${iconColor}20` }}
        >
          <Icon name={icon} size={24} color={iconColor} />
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon 
            name={changeType === 'increase' ? 'TrendingUp' : 'TrendingDown'} 
            size={16} 
            color={changeType === 'increase' ? 'var(--color-success)' : 'var(--color-error)'} 
          />
          <span 
            className={`text-sm font-medium ${
              changeType === 'increase' ? 'text-success' : 'text-error'
            }`}
          >
            {change}
          </span>
          <span className="text-xs text-muted-foreground">vs last period</span>
        </div>
      </div>
      {sparklineData && sparklineData?.length > 0 && (
        <div className="mt-4 h-12 flex items-end gap-1">
          {sparklineData?.map((value, index) => (
            <motion.div
              key={index}
              initial={{ height: 0 }}
              animate={{ height: `${(value / Math.max(...sparklineData)) * 100}%` }}
              transition={{ duration: 0.5, delay: delay + (index * 0.05) }}
              className="flex-1 rounded-t"
              style={{ backgroundColor: iconColor, opacity: 0.6 }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default KPICard;