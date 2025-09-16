import React from 'react';
import { Button } from '../ui/button';
import { ChevronUp, TrendingUp, TrendingDown } from 'lucide-react';

interface SparklineChartProps {
  data: number[];
  currentValue: number;
  delta: string;
  trend: 'up' | 'down' | 'stable';
  unit: string;
  color: string;
  onExpand?: () => void;
}

export function SparklineChart({ 
  data, 
  currentValue, 
  delta, 
  trend, 
  unit, 
  color, 
  onExpand 
}: SparklineChartProps) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const points = data.map((value, index) => ({
    x: (index / (data.length - 1)) * 100,
    y: 100 - ((value - min) / range) * 100
  }));

  const pathData = `M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`;

  const getTrendIcon = () => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-3 h-3 text-red-500" />;
      case 'down': return <TrendingDown className="w-3 h-3 text-green-500" />;
      default: return <div className="w-3 h-3 rounded-full bg-gray-400" />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up': return 'text-red-500';
      case 'down': return 'text-green-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-medium">{currentValue}{unit}</span>
          <div className="flex items-center gap-1">
            {getTrendIcon()}
            <span className={`text-xs ${getTrendColor()}`}>{delta}</span>
          </div>
        </div>
        {onExpand && (
          <Button variant="ghost" size="sm" className="p-1" onClick={onExpand}>
            <ChevronUp className="w-3 h-3" />
          </Button>
        )}
      </div>

      <div className="relative h-12 w-full">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" className={`${color}`} stopOpacity="0.3" />
              <stop offset="100%" className={`${color}`} stopOpacity="0.1" />
            </linearGradient>
          </defs>
          
          {/* Fill area under curve */}
          <path
            d={`${pathData} L 100,100 L 0,100 Z`}
            fill={`url(#gradient-${color})`}
            className="transition-all duration-300"
          />
          
          {/* Line */}
          <path
            d={pathData}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`${color} transition-all duration-300`}
          />
          
          {/* Current value dot */}
          <circle
            cx={points[points.length - 1]?.x || 0}
            cy={points[points.length - 1]?.y || 0}
            r="2"
            fill="currentColor"
            className={`${color}`}
          />
        </svg>
      </div>
    </div>
  );
}