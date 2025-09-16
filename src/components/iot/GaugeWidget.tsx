import React from 'react';

interface GaugeWidgetProps {
  value: number;
  max: number;
  min?: number;
  label: string;
  unit?: string;
  color?: 'blue' | 'green' | 'red' | 'amber';
  size?: 'sm' | 'md' | 'lg';
}

export function GaugeWidget({ 
  value, 
  max, 
  min = 0, 
  label, 
  unit = '', 
  color = 'blue',
  size = 'md' 
}: GaugeWidgetProps) {
  const percentage = ((value - min) / (max - min)) * 100;
  const circumference = 2 * Math.PI * 28;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const sizeClasses = {
    sm: { container: 'w-12 h-12', text: 'text-xs', label: 'text-xs' },
    md: { container: 'w-16 h-16', text: 'text-sm', label: 'text-xs' },
    lg: { container: 'w-20 h-20', text: 'text-base', label: 'text-sm' }
  };

  const colorClasses = {
    blue: 'text-blue-500',
    green: 'text-green-500',
    red: 'text-red-500',
    amber: 'text-amber-500'
  };

  const getValueColor = () => {
    if (color === 'red') return percentage > 80 ? 'text-red-600' : 'text-gray-600';
    if (color === 'amber') return percentage > 70 ? 'text-amber-600' : 'text-gray-600';
    if (color === 'green') return percentage > 50 ? 'text-green-600' : 'text-gray-600';
    return 'text-blue-600';
  };

  return (
    <div className="text-center">
      <div className={`relative ${sizeClasses[size].container} mx-auto mb-2`}>
        <svg className="transform -rotate-90 w-full h-full">
          {/* Background circle */}
          <circle
            cx="50%"
            cy="50%"
            r="28"
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            className="text-gray-200"
          />
          
          {/* Progress circle */}
          <circle
            cx="50%"
            cy="50%"
            r="28"
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={`${colorClasses[color]} transition-all duration-500 ease-out`}
            strokeLinecap="round"
          />
        </svg>
        
        {/* Value text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`${sizeClasses[size].text} font-medium ${getValueColor()}`}>
            {value}{unit}
          </span>
        </div>
      </div>
      
      {/* Label */}
      <p className={`${sizeClasses[size].label} text-muted-foreground font-medium`}>
        {label}
      </p>
      
      {/* Optional range indicator */}
      {size !== 'sm' && (
        <div className="mt-1">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{min}</span>
            <span>{max}</span>
          </div>
        </div>
      )}
    </div>
  );
}