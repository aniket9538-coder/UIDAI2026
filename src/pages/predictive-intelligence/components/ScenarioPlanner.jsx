import React from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const ScenarioPlanner = ({ scenarios, activeScenario, onScenarioChange, onParameterChange, onRunSimulation }) => {
  return (
    <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base md:text-lg font-semibold font-heading text-foreground">
          Scenario Planning
        </h3>
        <Icon name="Sliders" size={20} color="var(--color-primary)" />
      </div>
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-muted-foreground mb-2 block">
            Select Scenario
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {scenarios?.map((scenario) => (
              <button
                key={scenario?.id}
                onClick={() => onScenarioChange(scenario?.id)}
                className={`
                  p-3 rounded-lg text-left transition-smooth border
                  ${activeScenario === scenario?.id
                    ? 'bg-primary text-primary-foreground border-primary shadow-elevation-1'
                    : 'bg-muted text-foreground border-border hover:border-primary/50'
                  }
                `}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Icon name={scenario?.icon} size={16} />
                  <span className="text-sm font-semibold">{scenario?.name}</span>
                </div>
                <p className="text-xs opacity-80">{scenario?.description}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground">Adjust Parameters</h4>
          
          <Input
            label="Policy Impact Factor"
            type="number"
            min="0"
            max="100"
            step="5"
            description="Expected percentage change in enrollment rate"
            className="mb-3"
          />

          <Input
            label="Seasonal Variation"
            type="number"
            min="-50"
            max="50"
            step="5"
            description="Seasonal adjustment percentage"
            className="mb-3"
          />

          <Input
            label="Demographic Shift"
            type="number"
            min="0"
            max="100"
            step="5"
            description="Population growth/migration factor"
            className="mb-3"
          />
        </div>

        <Button
          variant="default"
          fullWidth
          iconName="Play"
          iconPosition="left"
          onClick={onRunSimulation}
        >
          Run Simulation
        </Button>

        <div className="mt-4 p-3 bg-muted rounded-lg">
          <div className="flex items-start gap-2">
            <Icon name="Info" size={16} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground">
              Simulations use machine learning models trained on 3+ years of historical data with 92% accuracy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScenarioPlanner;