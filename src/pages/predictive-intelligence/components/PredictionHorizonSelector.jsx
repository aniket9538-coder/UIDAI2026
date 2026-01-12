import React from 'react';
import Icon from '../../../components/AppIcon';

const PredictionHorizonSelector = ({ selectedHorizon, onHorizonChange, horizonOptions }) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-medium text-muted-foreground mr-2">
        Forecast Horizon:
      </span>
      {horizonOptions?.map((option) => (
        <button
          key={option?.value}
          onClick={() => onHorizonChange(option?.value)}
          className={`
            px-3 py-1.5 md:px-4 md:py-2 rounded-lg text-sm font-medium
            transition-smooth flex items-center gap-2
            ${selectedHorizon === option?.value
              ? 'bg-primary text-primary-foreground shadow-elevation-2'
              : 'bg-muted text-foreground hover:bg-muted/80'
            }
          `}
        >
          <Icon name={option?.icon} size={16} />
          <span className="hidden sm:inline">{option?.label}</span>
          <span className="sm:hidden">{option?.shortLabel}</span>
        </button>
      ))}
    </div>
  );
};

export default PredictionHorizonSelector;