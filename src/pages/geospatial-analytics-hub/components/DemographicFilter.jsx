import React from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox, CheckboxGroup } from '../../../components/ui/Checkbox';

const DemographicFilter = ({ selectedDemographics, onDemographicChange }) => {
  const ageGroups = [
    { id: '0-18', label: '0-18 years', count: '24.5M' },
    { id: '19-35', label: '19-35 years', count: '42.8M' },
    { id: '36-60', label: '36-60 years', count: '38.2M' },
    { id: '60+', label: '60+ years', count: '15.6M' }
  ];

  const genderOptions = [
    { id: 'male', label: 'Male', count: '62.1M' },
    { id: 'female', label: 'Female', count: '58.9M' },
    { id: 'other', label: 'Other', count: '0.1M' }
  ];

  const urbanRuralOptions = [
    { id: 'urban', label: 'Urban', count: '48.3M' },
    { id: 'rural', label: 'Rural', count: '72.8M' }
  ];

  const handleCheckboxChange = (category, id, checked) => {
    const currentSelection = selectedDemographics?.[category] || [];
    const newSelection = checked
      ? [...currentSelection, id]
      : currentSelection?.filter(item => item !== id);
    
    onDemographicChange({
      ...selectedDemographics,
      [category]: newSelection
    });
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-2 p-4 border border-border">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="Users" size={18} color="var(--color-primary)" />
        <h3 className="font-semibold font-heading text-sm text-foreground">
          Demographic Segmentation
        </h3>
      </div>
      <div className="space-y-4">
        <CheckboxGroup label="Age Groups">
          {ageGroups?.map((group) => (
            <div key={group?.id} className="flex items-center justify-between">
              <Checkbox
                label={group?.label}
                checked={selectedDemographics?.ageGroups?.includes(group?.id)}
                onChange={(e) => handleCheckboxChange('ageGroups', group?.id, e?.target?.checked)}
              />
              <span className="text-xs font-caption text-muted-foreground">
                {group?.count}
              </span>
            </div>
          ))}
        </CheckboxGroup>

        <div className="pt-4 border-t border-border">
          <CheckboxGroup label="Gender">
            {genderOptions?.map((option) => (
              <div key={option?.id} className="flex items-center justify-between">
                <Checkbox
                  label={option?.label}
                  checked={selectedDemographics?.gender?.includes(option?.id)}
                  onChange={(e) => handleCheckboxChange('gender', option?.id, e?.target?.checked)}
                />
                <span className="text-xs font-caption text-muted-foreground">
                  {option?.count}
                </span>
              </div>
            ))}
          </CheckboxGroup>
        </div>

        <div className="pt-4 border-t border-border">
          <CheckboxGroup label="Location Type">
            {urbanRuralOptions?.map((option) => (
              <div key={option?.id} className="flex items-center justify-between">
                <Checkbox
                  label={option?.label}
                  checked={selectedDemographics?.locationType?.includes(option?.id)}
                  onChange={(e) => handleCheckboxChange('locationType', option?.id, e?.target?.checked)}
                />
                <span className="text-xs font-caption text-muted-foreground">
                  {option?.count}
                </span>
              </div>
            ))}
          </CheckboxGroup>
        </div>
      </div>
    </div>
  );
};

export default DemographicFilter;