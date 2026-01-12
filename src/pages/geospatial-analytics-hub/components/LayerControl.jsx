import React from 'react';
import Icon from '../../../components/AppIcon';

const STATES = [
  'Maharashtra',
  'Bihar',
  'Karnataka',
  'Uttar Pradesh',
  'West Bengal'
];

const LayerControl = ({
  activeLayer,
  onLayerChange,
  selectedStates = [],
  toggleState
}) => {

  const layers = [
    {
      id: 'enrollment',
      label: 'Enrollment Density',
      description: 'Total enrollments per 1000 population',
      icon: 'Users'
    },
    {
      id: 'biometric',
      label: 'Biometric Updates',
      description: 'Monthly biometric update frequency',
      icon: 'Fingerprint'
    },
    {
      id: 'stress',
      label: 'Stress Level',
      description: 'Composite operational load per district',
      icon: 'AlertTriangle'
    },
    {
      id: 'anomaly',
      label: 'Anomaly Zones',
      description: 'Districts with unusual patterns',
      icon: 'AlertTriangle'
    }
  ];

  return (
    <div className="bg-card rounded-lg shadow-elevation-2 p-4 border border-border">

      {/* HEADER */}
      <div className="flex items-center gap-2 mb-4">
        <Icon name="Layers" size={18} color="var(--color-primary)" />
        <h3 className="font-semibold font-heading text-sm text-foreground">
          Data Layers
        </h3>
      </div>

      {/* LAYERS */}
      <div className="space-y-2">
        {layers.map((layer) => {
          const isActive = activeLayer === layer.id;

          return (
            <button
              key={layer.id}
              onClick={() => onLayerChange(layer.id)}
              className={`
                w-full flex items-start gap-3 p-3 rounded-lg
                transition-smooth border
                ${isActive
                  ? 'bg-primary/10 border-primary shadow-elevation-1'
                  : 'bg-background border-border hover:bg-muted'
                }
              `}
            >
              <div className={`flex-shrink-0 mt-0.5 ${isActive ? 'text-primary' : ''}`}>
                <Icon name={layer.icon} size={20} />
              </div>

              <div className="flex-1 min-w-0 text-left">
                <div className="font-medium text-sm text-foreground mb-0.5">
                  {layer.label}
                </div>
                <div className="text-xs font-caption text-muted-foreground">
                  {layer.description}
                </div>
              </div>

              {isActive && (
                <Icon name="Check" size={16} color="var(--color-primary)" />
              )}
            </button>
          );
        })}
      </div>

      {/* 🔥 STATE FILTER (SAME BOX, BELOW LAYERS) */}
      {activeLayer === 'enrollment' && (
        <div className="mt-4 pt-3 border-t border-border space-y-2">
          <h4 className="text-sm font-semibold">Filter by State</h4>

          {STATES.map((state) => (
            <label
              key={state}
              className="flex items-center gap-2 text-sm"
            >
              <input
                type="checkbox"
                checked={selectedStates.includes(state)}
                onChange={() => toggleState(state)}
              />
              {state}
            </label>
          ))}
        </div>
      )}

    </div>
  );
};

export default LayerControl;
