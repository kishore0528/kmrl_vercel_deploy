import React from 'react';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { Users, TrendingUp, TrendingDown } from 'lucide-react';

interface HeatmapRowProps {
  stations: Array<{
    name: string;
    current: number;
    capacity: number;
    trend?: 'up' | 'down' | 'stable';
    eta?: string;
  }>;
  title?: string;
}

export function HeatmapRow({ stations, title = "Station Passenger Load" }: HeatmapRowProps) {
  const getLoadColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 70) return 'bg-amber-500';
    if (percentage >= 50) return 'bg-blue-500';
    return 'bg-green-500';
  };

  const getLoadLevel = (percentage: number) => {
    if (percentage >= 90) return 'Critical';
    if (percentage >= 70) return 'High';
    if (percentage >= 50) return 'Medium';
    return 'Low';
  };

  const getTrendIcon = (trend: string | undefined) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-3 h-3 text-red-500" />;
      case 'down': return <TrendingDown className="w-3 h-3 text-green-500" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium flex items-center gap-2">
          <Users className="w-4 h-4" />
          {title}
        </h3>
        <Badge variant="outline" className="text-xs">
          Live
        </Badge>
      </div>

      <div className="space-y-3">
        {stations.map((station, index) => {
          const percentage = (station.current / station.capacity) * 100;
          
          return (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{station.name}</span>
                  {station.trend && getTrendIcon(station.trend)}
                  {station.eta && (
                    <span className="text-xs text-muted-foreground">ETA {station.eta}</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">
                    {station.current}/{station.capacity}
                  </span>
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${
                      percentage >= 90 ? 'text-red-600 bg-red-50' :
                      percentage >= 70 ? 'text-amber-600 bg-amber-50' :
                      percentage >= 50 ? 'text-blue-600 bg-blue-50' :
                      'text-green-600 bg-green-50'
                    }`}
                  >
                    {getLoadLevel(percentage)}
                  </Badge>
                </div>
              </div>
              
              <div className="relative">
                <Progress 
                  value={percentage} 
                  className="h-3"
                />
                {/* Custom color overlay */}
                <div 
                  className={`absolute top-0 left-0 h-3 rounded-full transition-all duration-300 ${getLoadColor(percentage)}`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>
              
              {percentage >= 85 && (
                <div className="flex items-center gap-1 text-xs text-red-600">
                  <Users className="w-3 h-3" />
                  <span>Near capacity - expect delays</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Summary stats */}
      <div className="pt-2 border-t">
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="text-center">
            <div className="font-medium">{stations.reduce((sum, s) => sum + s.current, 0)}</div>
            <div className="text-muted-foreground">Total Pax</div>
          </div>
          <div className="text-center">
            <div className="font-medium">
              {Math.round((stations.reduce((sum, s) => sum + s.current, 0) / stations.reduce((sum, s) => sum + s.capacity, 0)) * 100)}%
            </div>
            <div className="text-muted-foreground">Avg Load</div>
          </div>
          <div className="text-center">
            <div className="font-medium text-amber-600">
              {stations.filter(s => (s.current / s.capacity) >= 0.7).length}
            </div>
            <div className="text-muted-foreground">High Load</div>
          </div>
        </div>
      </div>
    </div>
  );
}