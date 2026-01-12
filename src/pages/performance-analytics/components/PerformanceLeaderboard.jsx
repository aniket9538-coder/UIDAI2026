import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const PerformanceLeaderboard = () => {
  const topPerformers = [
    {
      id: 1,
      centerName: "Delhi Central Hub",
      centerCode: "DL-001",
      state: "Delhi",
      score: 96,
      throughput: 5200,
      efficiency: 94,
      satisfaction: 4.8,
      improvement: 8,
      rank: 1
    },
    {
      id: 2,
      centerName: "Mumbai West Center",
      centerCode: "MH-045",
      state: "Maharashtra",
      score: 94,
      throughput: 4900,
      efficiency: 92,
      satisfaction: 4.7,
      improvement: 6,
      rank: 2
    },
    {
      id: 3,
      centerName: "Bangalore Tech Park",
      centerCode: "KA-023",
      state: "Karnataka",
      score: 92,
      throughput: 4700,
      efficiency: 91,
      satisfaction: 4.6,
      improvement: 5,
      rank: 3
    },
    {
      id: 4,
      centerName: "Hyderabad HITEC City",
      centerCode: "TG-012",
      state: "Telangana",
      score: 90,
      throughput: 4500,
      efficiency: 89,
      satisfaction: 4.5,
      improvement: 4,
      rank: 4
    },
    {
      id: 5,
      centerName: "Chennai Anna Nagar",
      centerCode: "TN-067",
      state: "Tamil Nadu",
      score: 88,
      throughput: 4300,
      efficiency: 87,
      satisfaction: 4.4,
      improvement: 3,
      rank: 5
    }
  ];

  const getRankBadge = (rank) => {
    const badges = {
      1: { icon: 'Trophy', color: 'text-warning', bg: 'bg-warning/10' },
      2: { icon: 'Medal', color: 'text-muted-foreground', bg: 'bg-muted' },
      3: { icon: 'Award', color: 'text-warning/70', bg: 'bg-warning/5' }
    };
    return badges?.[rank] || { icon: 'Star', color: 'text-muted-foreground', bg: 'bg-muted' };
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="card h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold font-heading text-foreground">
            Top Performers
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            Highest scoring centers this week
          </p>
        </div>
        <Icon name="TrendingUp" size={20} color="var(--color-success)" />
      </div>
      <div className="space-y-4">
        {topPerformers?.map((center, index) => {
          const badge = getRankBadge(center?.rank);
          return (
            <motion.div
              key={center?.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.6 + (index * 0.1) }}
              className="p-4 rounded-lg bg-muted/50 hover:bg-muted transition-smooth cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${badge?.bg}`}>
                  <Icon name={badge?.icon} size={20} className={badge?.color} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-foreground truncate">
                        {center?.centerName}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {center?.centerCode} • {center?.state}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-success/10">
                      <Icon name="TrendingUp" size={12} color="var(--color-success)" />
                      <span className="text-xs font-semibold text-success">
                        +{center?.improvement}%
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Performance Score</span>
                      <span className="font-semibold text-foreground">{center?.score}/100</span>
                    </div>
                    <div className="w-full h-1.5 bg-background rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${center?.score}%` }}
                        transition={{ duration: 1, delay: 0.7 + (index * 0.1) }}
                        className="h-full bg-gradient-to-r from-primary to-success rounded-full"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-border">
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Throughput</p>
                        <p className="text-sm font-semibold text-foreground">
                          {center?.throughput?.toLocaleString('en-IN')}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Efficiency</p>
                        <p className="text-sm font-semibold text-foreground">{center?.efficiency}%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Rating</p>
                        <p className="text-sm font-semibold text-foreground">{center?.satisfaction}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default PerformanceLeaderboard;