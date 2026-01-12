import React from 'react';

const STATES = [
  'All States',
  'Maharashtra',
  'Karnataka',
  'Bihar',
  'Uttar Pradesh',
  'West Bengal'
];

const EnrollmentStateFilter = ({ selectedState, onChange }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <h3 className="text-sm font-semibold mb-3">
        State Filter
      </h3>

      <div className="space-y-2">
        {STATES.map((state) => (
          <label
            key={state}
            className="flex items-center gap-2 cursor-pointer text-sm"
          >
            <input
              type="radio"
              name="state"
              value={state}
              checked={selectedState === state}
              onChange={() => onChange(state)}
            />
            {state}
          </label>
        ))}
      </div>

      <p className="text-xs text-muted-foreground mt-3">
        Showing districts for selected state
      </p>
    </div>
  );
};

export default EnrollmentStateFilter;
