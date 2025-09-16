import React from 'react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { AlertTriangle, Clock, Wifi, Eye } from 'lucide-react';

interface IoTTrainTileProps {
  trainId: string;
  readinessScore: number;
  lastUpdated: string;
  confidence: 'high' | 'medium' | 'low';
  topAlerts: string[];
  onClick: () => void;
}

export function IoTTrainTile({ 
  trainId, 
  readinessScore, 
  lastUpdated, 
  confidence, 
  topAlerts, 
  onClick 
}: IoTTrainTileProps) {
  const getReadinessColor = (score: number) => {
    if (score >= 90) return 'text-green-600 border-green-200';
    if (score >= 70) return 'text-amber-600 border-amber-200';
    return 'text-red-600 border-red-200';
  };

  const getConfidenceColor = (conf: string) => {
    switch (conf) {
      case 'high': return 'bg-green-50 text-green-700 border-green-200';
      case 'medium': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'low': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700';
    }
  };

  return (
    <Card className={`cursor-pointer hover:shadow-md transition-shadow ${getReadinessColor(readinessScore)}`} onClick={onClick}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-semibold">{trainId}</h3>
            <Badge variant="outline" className={`text-xs ${getConfidenceColor(confidence)}`}>
              {confidence} confidence
            </Badge>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold">{readinessScore}</div>
            <div className="text-xs text-muted-foreground">readiness</div>
          </div>
        </div>

        {/* 3D Thumbnail Placeholder */}
        <div className="h-16 bg-gradient-to-br from-blue-50 to-blue-100 rounded mb-3 flex items-center justify-center">
          <Wifi className="w-6 h-6 text-blue-400" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Last updated</span>
            <span>{lastUpdated}</span>
          </div>

          {topAlerts.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">Top Alerts</p>
              {topAlerts.slice(0, 2).map((alert, index) => (
                <div key={index} className="flex items-center gap-1 text-xs">
                  <AlertTriangle className="w-3 h-3 text-amber-500" />
                  <span className="truncate">{alert}</span>
                </div>
              ))}
            </div>
          )}

          <Button variant="outline" size="sm" className="w-full mt-3">
            <Eye className="w-3 h-3 mr-2" />
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}