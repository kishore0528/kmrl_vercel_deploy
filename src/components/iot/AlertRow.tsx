import React from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { AlertTriangle, Clock, Info, Eye, ArrowUpRight } from 'lucide-react';

interface AlertRowProps {
  id: string;
  severity: 'critical' | 'warning' | 'info';
  time: string;
  trainId: string;
  reason: string;
  confidence: number;
  correlated?: boolean;
  onView: () => void;
  onQuickAction?: () => void;
}

export function AlertRow({
  id,
  severity,
  time,
  trainId,
  reason,
  confidence,
  correlated = false,
  onView,
  onQuickAction
}: AlertRowProps) {
  const getSeverityIcon = () => {
    switch (severity) {
      case 'critical': return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'warning': return <Clock className="w-4 h-4 text-amber-500" />;
      case 'info': return <Info className="w-4 h-4 text-blue-500" />;
      default: return <Info className="w-4 h-4" />;
    }
  };

  const getSeverityColor = () => {
    switch (severity) {
      case 'critical': return 'border-l-red-500 bg-red-50/50';
      case 'warning': return 'border-l-amber-500 bg-amber-50/50';
      case 'info': return 'border-l-blue-500 bg-blue-50/50';
      default: return 'border-l-gray-500 bg-gray-50/50';
    }
  };

  const getConfidenceColor = () => {
    if (confidence >= 90) return 'text-green-600 bg-green-50 border-green-200';
    if (confidence >= 70) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  return (
    <div className={`border-l-4 rounded-r-lg p-3 space-y-3 transition-all hover:shadow-sm ${getSeverityColor()}`}>
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          {getSeverityIcon()}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">{time}</span>
              <Badge variant="outline" className="text-xs">{trainId}</Badge>
              {correlated && (
                <Badge variant="secondary" className="text-xs">
                  Correlated
                </Badge>
              )}
            </div>
          </div>
        </div>
        
        <Badge variant="outline" className={`text-xs ${getConfidenceColor()}`}>
          {confidence}%
        </Badge>
      </div>

      {/* Reason */}
      <p className="text-sm text-gray-700 pl-7">
        {reason}
      </p>

      {/* Actions */}
      <div className="flex items-center justify-between pl-7">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">ID: {id}</span>
        </div>
        
        <div className="flex items-center gap-2">
          {onQuickAction && (
            <Button variant="ghost" size="sm" onClick={onQuickAction}>
              <ArrowUpRight className="w-3 h-3 mr-1" />
              Quick Fix
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={onView}>
            <Eye className="w-3 h-3 mr-1" />
            View
          </Button>
        </div>
      </div>
    </div>
  );
}