import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DistrictPredictionTable = ({ predictions }) => {
  const [sortConfig, setSortConfig] = useState({ key: 'predictedVolume', direction: 'desc' });
  const [searchTerm, setSearchTerm] = useState('');

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig?.key === key && sortConfig?.direction === 'asc' ? 'desc' : 'asc'
    });
  };

  const sortedData = [...predictions]?.sort((a, b) => {
    if (sortConfig?.direction === 'asc') {
      return a?.[sortConfig?.key] > b?.[sortConfig?.key] ? 1 : -1;
    }
    return a?.[sortConfig?.key] < b?.[sortConfig?.key] ? 1 : -1;
  });

  const filteredData = sortedData?.filter(item =>
    item?.district?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    item?.state?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'High': return 'text-error bg-error/10';
      case 'Medium': return 'text-warning bg-warning/10';
      case 'Low': return 'text-success bg-success/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-2 border border-border overflow-hidden">
      <div className="p-4 md:p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base md:text-lg font-semibold font-heading text-foreground">
              District-wise Predictions
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Forecasted enrollment volumes and resource requirements
            </p>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-initial">
              <Icon 
                name="Search" 
                size={16} 
                color="var(--color-muted-foreground)"
                className="absolute left-3 top-1/2 -translate-y-1/2"
              />
              <input
                type="text"
                placeholder="Search district or state..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e?.target?.value)}
                className="w-full sm:w-64 pl-9 pr-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <Button variant="outline" size="icon">
              <Icon name="Download" size={18} />
            </Button>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              {[
                { key: 'district', label: 'District' },
                { key: 'state', label: 'State' },
                { key: 'predictedVolume', label: 'Predicted Volume' },
                { key: 'recommendedStaff', label: 'Staff Required' },
                { key: 'infrastructureNeeds', label: 'Infrastructure' },
                { key: 'capacityRisk', label: 'Risk Level' }
              ]?.map((column) => (
                <th
                  key={column?.key}
                  onClick={() => handleSort(column?.key)}
                  className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider cursor-pointer hover:bg-muted/80 transition-smooth"
                >
                  <div className="flex items-center gap-2">
                    {column?.label}
                    <Icon 
                      name={sortConfig?.key === column?.key && sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
                      size={14}
                      color={sortConfig?.key === column?.key ? 'var(--color-primary)' : 'var(--color-muted-foreground)'}
                    />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredData?.map((row, index) => (
              <tr key={index} className="hover:bg-muted/50 transition-smooth">
                <td className="px-4 py-3 text-sm font-medium text-foreground whitespace-nowrap">
                  {row?.district}
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground whitespace-nowrap">
                  {row?.state}
                </td>
                <td className="px-4 py-3 text-sm font-semibold text-foreground whitespace-nowrap">
                  {row?.predictedVolume?.toLocaleString('en-IN')}
                </td>
                <td className="px-4 py-3 text-sm text-foreground whitespace-nowrap">
                  {row?.recommendedStaff}
                </td>
                <td className="px-4 py-3 text-sm text-foreground">
                  <div className="flex flex-wrap gap-1">
                    {row?.infrastructureNeeds?.map((need, idx) => (
                      <span key={idx} className="px-2 py-0.5 text-xs bg-muted rounded">
                        {need}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 text-sm whitespace-nowrap">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getRiskColor(row?.capacityRisk)}`}>
                    {row?.capacityRisk}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredData?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="Search" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-3 opacity-50" />
          <p className="text-sm text-muted-foreground">No districts found matching your search.</p>
        </div>
      )}
      <div className="p-4 border-t border-border bg-muted/30">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Showing {filteredData?.length} of {predictions?.length} districts</span>
          <span>Last updated: 06/01/2026 08:15 AM</span>
        </div>
      </div>
    </div>
  );
};

export default DistrictPredictionTable;