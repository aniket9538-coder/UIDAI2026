import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const InvestigationPanel = ({ selectedAlert }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!selectedAlert) {
    return (
      <div className="bg-card rounded-lg p-6 md:p-8 shadow-elevation-2 flex flex-col items-center justify-center min-h-[400px]">
        <Icon name="Search" size={48} color="var(--color-muted-foreground)" />
        <h3 className="text-lg font-semibold font-heading text-foreground mt-4">
          No Alert Selected
        </h3>
        <p className="text-sm text-muted-foreground text-center mt-2 max-w-md">
          Select an alert from the queue to view detailed investigation insights and AI-generated recommendations
        </p>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'FileText' },
    { id: 'insights', label: 'AI Insights', icon: 'Brain' },
    { id: 'transactions', label: 'Transactions', icon: 'List' },
    { id: 'recommendations', label: 'Actions', icon: 'CheckCircle' }
  ];

  return (
    <div className="bg-card rounded-lg shadow-elevation-2">
      <div className="border-b border-border p-4 md:p-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg md:text-xl font-semibold font-heading text-foreground">
              Investigation Panel
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Alert ID: {selectedAlert?.id} • {selectedAlert?.location}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" iconName="Download">
              Export
            </Button>
            <Button variant="default" size="sm" iconName="Share2">
              Share
            </Button>
          </div>
        </div>
      </div>
      <div className="border-b border-border overflow-x-auto">
        <div className="flex items-center gap-2 px-4 md:px-6">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`
                flex items-center gap-2 px-4 py-3 border-b-2 transition-smooth whitespace-nowrap
                ${activeTab === tab?.id
                  ? 'border-primary text-primary font-semibold' :'border-transparent text-muted-foreground hover:text-foreground'
                }
              `}
            >
              <Icon name={tab?.icon} size={16} />
              <span className="text-sm font-caption">{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-4 md:p-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-background rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="AlertTriangle" size={16} color="var(--color-error)" />
                  <span className="text-xs font-caption text-muted-foreground">Severity</span>
                </div>
                <p className="text-lg font-semibold font-heading text-foreground capitalize">
                  {selectedAlert?.severity}
                </p>
              </div>
              <div className="bg-background rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="Target" size={16} color="var(--color-primary)" />
                  <span className="text-xs font-caption text-muted-foreground">Confidence</span>
                </div>
                <p className="text-lg font-semibold font-heading text-foreground">
                  {selectedAlert?.confidence}%
                </p>
              </div>
              <div className="bg-background rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="Users" size={16} color="var(--color-accent)" />
                  <span className="text-xs font-caption text-muted-foreground">Affected</span>
                </div>
                <p className="text-lg font-semibold font-heading text-foreground">
                  {selectedAlert?.affectedCount?.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="bg-background rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="Clock" size={16} color="var(--color-warning)" />
                  <span className="text-xs font-caption text-muted-foreground">Duration</span>
                </div>
                <p className="text-lg font-semibold font-heading text-foreground">
                  {selectedAlert?.duration}
                </p>
              </div>
            </div>

            <div className="bg-background rounded-lg p-4">
              <h4 className="text-sm font-semibold font-heading text-foreground mb-3">
                Geographic Distribution
              </h4>
              <div className="w-full h-64 rounded-lg overflow-hidden">
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title={selectedAlert?.location}
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${selectedAlert?.mapLat},${selectedAlert?.mapLng}&z=10&output=embed`}
                  className="border-0"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'insights' && (
          <div className="space-y-4">
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Icon name="Brain" size={20} color="var(--color-primary)" />
                <div className="flex-1">
                  <h4 className="text-sm font-semibold font-heading text-foreground mb-2">
                    AI-Generated Insights
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedAlert?.aiInsights}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold font-heading text-foreground">
                Contributing Factors
              </h4>
              {selectedAlert?.contributingFactors?.map((factor, index) => (
                <div key={index} className="bg-background rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                      <span className="text-sm font-semibold text-accent">{index + 1}</span>
                    </div>
                    <div className="flex-1">
                      <h5 className="text-sm font-semibold font-heading text-foreground mb-1">
                        {factor?.title}
                      </h5>
                      <p className="text-sm text-muted-foreground">
                        {factor?.description}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex-1 bg-muted rounded-full h-2">
                          <div
                            className="bg-accent rounded-full h-2 transition-smooth"
                            style={{ width: `${factor?.impact}%` }}
                          />
                        </div>
                        <span className="text-xs font-caption text-muted-foreground whitespace-nowrap">
                          {factor?.impact}% impact
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'transactions' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold font-heading text-foreground">
                Suspicious Transactions
              </h4>
              <span className="text-xs font-caption text-muted-foreground">
                Showing {selectedAlert?.transactions?.length} of {selectedAlert?.affectedCount?.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left text-xs font-caption text-muted-foreground py-3 px-2">Transaction ID</th>
                    <th className="text-left text-xs font-caption text-muted-foreground py-3 px-2">Type</th>
                    <th className="text-left text-xs font-caption text-muted-foreground py-3 px-2">Timestamp</th>
                    <th className="text-left text-xs font-caption text-muted-foreground py-3 px-2">Risk Score</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedAlert?.transactions?.map((transaction) => (
                    <tr key={transaction?.id} className="border-b border-border hover:bg-muted/50 transition-smooth">
                      <td className="text-sm font-caption text-foreground py-3 px-2">{transaction?.id}</td>
                      <td className="text-sm font-caption text-foreground py-3 px-2">{transaction?.type}</td>
                      <td className="text-sm font-caption text-muted-foreground py-3 px-2">{transaction?.timestamp}</td>
                      <td className="py-3 px-2">
                        <span className={`text-xs font-semibold px-2 py-1 rounded ${
                          transaction?.riskScore >= 80 ? 'bg-error/10 text-error' :
                          transaction?.riskScore >= 60 ? 'bg-warning/10 text-warning': 'bg-accent/10 text-accent'
                        }`}>
                          {transaction?.riskScore}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'recommendations' && (
          <div className="space-y-4">
            <div className="bg-success/5 border border-success/20 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Icon name="Lightbulb" size={20} color="var(--color-success)" />
                <div className="flex-1">
                  <h4 className="text-sm font-semibold font-heading text-foreground mb-2">
                    Recommended Actions
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Based on AI analysis and historical patterns, the following actions are recommended
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {selectedAlert?.recommendations?.map((recommendation, index) => (
                <div key={index} className="bg-background rounded-lg p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon name="CheckCircle" size={16} color="var(--color-primary)" />
                      </div>
                      <div className="flex-1">
                        <h5 className="text-sm font-semibold font-heading text-foreground mb-1">
                          {recommendation?.action}
                        </h5>
                        <p className="text-sm text-muted-foreground mb-2">
                          {recommendation?.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-caption px-2 py-1 rounded bg-muted text-muted-foreground">
                            Priority: {recommendation?.priority}
                          </span>
                          <span className="text-xs font-caption px-2 py-1 rounded bg-muted text-muted-foreground">
                            Impact: {recommendation?.impact}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Execute
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InvestigationPanel;