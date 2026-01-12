import React from 'react';
import Icon from '../../../components/AppIcon';

const ConfidenceIndicator = ({ confidence, size = 'default' }) => {
  const getConfidenceColor = (value) => {
    if (value >= 80) return 'text-success';
    if (value >= 60) return 'text-accent';
    if (value >= 40) return 'text-warning';
    return 'text-error';
  };

  const getConfidenceLabel = (value) => {
    if (value >= 80) return 'High';
    if (value >= 60) return 'Medium';
    if (value >= 40) return 'Low';
    return 'Very Low';
  };

  const sizeClasses = {
    sm: 'w-16 h-16',
    default: 'w-24 h-24',
    lg: 'w-32 h-32'
  };

  const textSizeClasses = {
    sm: 'text-lg',
    default: 'text-2xl',
    lg: 'text-3xl'
  };

  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (confidence / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`relative ${sizeClasses?.[size]}`}>
        <svg className="transform -rotate-90 w-full h-full">
          <circle
            cx="50%"
            cy="50%"
            r="45%"
            stroke="var(--color-muted)"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="50%"
            cy="50%"
            r="45%"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className={`${getConfidenceColor(confidence)} transition-all duration-1000`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`${textSizeClasses?.[size]} font-bold font-heading ${getConfidenceColor(confidence)}`}>
            {confidence}%
          </span>
        </div>
      </div>
      <div className="flex items-center gap-1">
        <Icon name="Target" size={14} color="var(--color-muted-foreground)" />
        <span className="text-xs font-caption text-muted-foreground">
          {getConfidenceLabel(confidence)} Confidence
        </span>
      </div>
    </div>
  );
};

export default ConfidenceIndicator;