import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { Slider } from './ui/slider';
import { 
  X,
  Box,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  ExternalLink,
  Download,
  Pin,
  AlertTriangle,
  Clock,
  TrendingUp,
  TrendingDown,
  Activity,
  Thermometer,
  Disc,
  Zap,
  FileText,
  Camera,
  ChevronRight,
  Info,
  CheckCircle2,
  Timer
} from 'lucide-react';

interface TrainIoTDrilldownModalProps {
  trainId: string;
  isOpen: boolean;
  onClose: () => void;
  userRole: string;
}

// Sample detailed IoT data for the selected train
const getTrainData = (trainId: string) => ({
  train_id: trainId,
  readiness_score: trainId === 'T014' ? 72 : 94,
  p_withdrawal: trainId === 'T014' ? 0.82 : 0.12,
  last_cert_date: '2024-09-01',
  open_wo_count: trainId === 'T014' ? 3 : 0,
  telemetry: {
    speed_kmph: { current: 65, history: [62, 64, 65, 67, 65] },
    motor_temp_C: { current: 78, history: [75, 76, 77, 78, 78] },
    vibration_rms_g: { current: 0.12, history: [0.09, 0.10, 0.11, 0.12, 0.12] },
    brake_pad_mm: { current: 8.5, history: [8.7, 8.6, 8.5, 8.5, 8.5] }
  },
  events: [
    {
      id: 'E001',
      timestamp: '20:31:12',
      type: 'vibration_alert',
      severity: 'critical',
      details: 'Vibration threshold exceeded: 0.12g (limit: 0.10g)',
      snapshot_hash: 'abc123',
      evidence_thumbnail: true
    },
    {
      id: 'E002',
      timestamp: '20:31:00',
      type: 'motor_temp',
      severity: 'warning',
      details: 'Motor temperature elevated: 78°C (warning: 75°C)',
      snapshot_hash: 'def456',
      evidence_thumbnail: true
    },
    {
      id: 'E003',
      timestamp: '20:30:45',
      type: 'door_cycle',
      severity: 'info',
      details: 'Door cycle count: 15,240 (milestone: 15,000)',
      snapshot_hash: 'ghi789',
      evidence_thumbnail: false
    }
  ],
  suggested_actions: [
    {
      action: 'Swap with T011',
      impact: { delay_min: 8, branding_risk: 'low' },
      confidence: 0.92
    },
    {
      action: 'Request expedited WO to RST',
      impact: { delay_min: 45, branding_risk: 'medium' },
      confidence: 0.78
    },
    {
      action: 'Force override (double approval)',
      impact: { delay_min: 0, branding_risk: 'high' },
      confidence: 0.45
    }
  ],
  confidence_sources: {
    data_confidence: 94,
    sources: ['CBTC', 'TCMS', 'Vibration Sensor'],
    missing_sources: ['Door Sensor']
  }
});

const hotspots = [
  { id: 'bogie1', label: 'Bogie 1', x: 25, y: 70, status: 'warning' },
  { id: 'doors', label: 'Doors', x: 50, y: 30, status: 'ok' },
  { id: 'hvac', label: 'HVAC', x: 75, y: 20, status: 'ok' },
  { id: 'bogie2', label: 'Bogie 2', x: 75, y: 70, status: 'critical' }
];

export function TrainIoTDrilldownModal({ trainId, isOpen, onClose, userRole }: TrainIoTDrilldownModalProps) {
  const [playbackTime, setPlaybackTime] = React.useState([50]);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [playbackSpeed, setPlaybackSpeed] = React.useState(1);
  const [selectedHotspot, setSelectedHotspot] = React.useState<string | null>(null);
  const [expandedEvent, setExpandedEvent] = React.useState<string | null>(null);

  const trainData = getTrainData(trainId);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'border-red-500 bg-red-500';
      case 'warning': return 'border-amber-500 bg-amber-500';
      case 'ok': return 'border-green-500 bg-green-500';
      default: return 'border-gray-500 bg-gray-500';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'warning': return <Clock className="w-4 h-4 text-amber-500" />;
      case 'info': return <Info className="w-4 h-4 text-blue-500" />;
      default: return <Info className="w-4 h-4" />;
    }
  };

  const getReadinessColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-amber-600';
    return 'text-red-600';
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-600 bg-green-50';
      case 'medium': return 'text-amber-600 bg-amber-50';
      case 'high': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl h-[90vh] p-0">
        <DialogHeader className="p-6 pb-0">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl">Train IoT Drilldown - {trainId}</DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-hidden">
          <div className="grid grid-cols-12 gap-6 p-6 h-full">
            {/* Left - 3D Viewer */}
            <div className="col-span-5">
              <Card className="h-full">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">3D Train Viewer</CardTitle>
                </CardHeader>
                <CardContent className="h-full">
                  <div className="relative h-80 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg border border-dashed border-slate-200">
                    {/* 3D Viewer Placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Box className="w-16 h-16 mx-auto mb-4 text-slate-400" />
                        <p className="text-sm text-muted-foreground mb-2">3D Digital Twin</p>
                        <p className="text-xs text-muted-foreground mb-4">Spline Embed Placeholder</p>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="w-3 h-3 mr-2" />
                          Open in Spline
                        </Button>
                      </div>
                    </div>

                    {/* Hotspots Overlay */}
                    {hotspots.map((hotspot) => (
                      <button
                        key={hotspot.id}
                        className={`absolute w-4 h-4 rounded-full border-2 cursor-pointer transition-all hover:scale-125 ${getStatusColor(hotspot.status)} ${
                          selectedHotspot === hotspot.id ? 'scale-125 ring-2 ring-blue-500' : ''
                        }`}
                        style={{ 
                          left: `${hotspot.x}%`, 
                          top: `${hotspot.y}%`,
                          transform: 'translate(-50%, -50%)'
                        }}
                        onClick={() => setSelectedHotspot(hotspot.id)}
                        title={hotspot.label}
                      />
                    ))}
                  </div>

                  {/* Hotspot Legend */}
                  <div className="mt-4 space-y-2">
                    <p className="text-sm font-medium">System Hotspots</p>
                    <div className="grid grid-cols-2 gap-2">
                      {hotspots.map((hotspot) => (
                        <div 
                          key={hotspot.id}
                          className={`flex items-center gap-2 p-2 rounded border cursor-pointer transition-colors ${
                            selectedHotspot === hotspot.id ? 'bg-blue-50 border-blue-200' : 'hover:bg-gray-50'
                          }`}
                          onClick={() => setSelectedHotspot(hotspot.id)}
                        >
                          <div className={`w-3 h-3 rounded-full ${getStatusColor(hotspot.status)}`}></div>
                          <span className="text-xs">{hotspot.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right - Details Panel */}
            <div className="col-span-7 space-y-4 overflow-y-auto">
              {/* Summary Strip */}
              <Card>
                <CardContent className="p-4">
                  <div className="grid grid-cols-5 gap-4 text-center">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Readiness Score</p>
                      <div className="relative w-16 h-16 mx-auto">
                        <svg className="transform -rotate-90 w-16 h-16">
                          <circle
                            cx="32"
                            cy="32"
                            r="28"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="transparent"
                            className="text-gray-200"
                          />
                          <circle
                            cx="32"
                            cy="32"
                            r="28"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="transparent"
                            strokeDasharray={`${2 * Math.PI * 28}`}
                            strokeDashoffset={`${2 * Math.PI * 28 * (1 - trainData.readiness_score / 100)}`}
                            className={getReadinessColor(trainData.readiness_score)}
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-sm font-medium">{trainData.readiness_score}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-xs text-muted-foreground mb-2">P(Withdrawal)</p>
                      <p className="text-lg font-semibold text-red-600">{trainData.p_withdrawal}</p>
                    </div>
                    
                    <div>
                      <p className="text-xs text-muted-foreground mb-2">Last Cert Date</p>
                      <p className="text-sm">{trainData.last_cert_date}</p>
                    </div>
                    
                    <div>
                      <p className="text-xs text-muted-foreground mb-2">Open WOs</p>
                      <p className="text-lg font-semibold">{trainData.open_wo_count}</p>
                    </div>
                    
                    <div>
                      <p className="text-xs text-muted-foreground mb-2">Data Quality</p>
                      <Badge variant="outline" className="text-xs">
                        {trainData.confidence_sources.data_confidence}%
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Live Telemetry */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Live Telemetry</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-blue-500" />
                          <span className="text-sm">Speed (km/h)</span>
                        </div>
                        <span className="font-medium">{trainData.telemetry.speed_kmph.current}</span>
                      </div>
                      <div className="h-16 bg-gradient-to-r from-blue-100 to-blue-200 rounded"></div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Thermometer className="w-4 h-4 text-red-500" />
                          <span className="text-sm">Motor Temp (°C)</span>
                        </div>
                        <span className="font-medium">{trainData.telemetry.motor_temp_C.current}</span>
                      </div>
                      <div className="h-16 bg-gradient-to-r from-red-100 to-red-200 rounded"></div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Activity className="w-4 h-4 text-orange-500" />
                          <span className="text-sm">Vibration (RMS g)</span>
                        </div>
                        <span className="font-medium">{trainData.telemetry.vibration_rms_g.current}</span>
                      </div>
                      <div className="h-16 bg-gradient-to-r from-orange-100 to-orange-200 rounded"></div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Disc className="w-4 h-4 text-green-500" />
                          <span className="text-sm">Brake Pad (mm)</span>
                        </div>
                        <span className="font-medium">{trainData.telemetry.brake_pad_mm.current}</span>
                      </div>
                      <div className="h-16 bg-gradient-to-r from-green-100 to-green-200 rounded"></div>
                    </div>
                  </div>

                  {/* Playback Controls */}
                  <div className="space-y-3 pt-4 border-t">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Playback Timeline</span>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <SkipBack className="w-3 h-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setIsPlaying(!isPlaying)}
                        >
                          {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                        </Button>
                        <Button variant="outline" size="sm">
                          <SkipForward className="w-3 h-3" />
                        </Button>
                        <span className="text-xs text-muted-foreground">{playbackSpeed}x</span>
                      </div>
                    </div>
                    <Slider
                      value={playbackTime}
                      onValueChange={setPlaybackTime}
                      max={100}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>20:00</span>
                      <span>20:55</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Event List */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Events & Evidence</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {trainData.events.map((event, index) => (
                    <div key={index} className="border rounded-lg p-3">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {getSeverityIcon(event.severity)}
                          <span className="text-sm font-medium">{event.timestamp}</span>
                          <Badge variant="outline" className="text-xs">{event.type}</Badge>
                        </div>
                        {event.evidence_thumbnail && (
                          <Camera className="w-4 h-4 text-muted-foreground" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{event.details}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Hash: {event.snapshot_hash}</span>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => setExpandedEvent(expandedEvent === event.id ? null : event.id)}
                        >
                          <ChevronRight className={`w-3 h-3 transition-transform ${expandedEvent === event.id ? 'rotate-90' : ''}`} />
                        </Button>
                      </div>
                      {expandedEvent === event.id && (
                        <div className="mt-3 pt-3 border-t space-y-2">
                          <p className="text-xs text-muted-foreground">Evidence attached:</p>
                          <div className="flex gap-2">
                            <div className="w-16 h-16 bg-gray-100 rounded border border-dashed"></div>
                            <div className="w-16 h-16 bg-gray-100 rounded border border-dashed"></div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Suggested Actions */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Suggested Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {trainData.suggested_actions.map((action, index) => (
                    <div key={index} className="border rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">{action.action}</span>
                        <Badge variant="outline" className="text-xs">
                          {Math.round(action.confidence * 100)}%
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mb-3 text-xs">
                        <div>
                          <span className="text-muted-foreground">Delay: </span>
                          <span>{action.impact.delay_min} min</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Risk: </span>
                          <Badge variant="outline" className={`text-xs ${getRiskColor(action.impact.branding_risk)}`}>
                            {action.impact.branding_risk}
                          </Badge>
                        </div>
                      </div>
                      <Button 
                        variant={index === 0 ? "default" : "outline"} 
                        size="sm" 
                        className="w-full"
                        disabled={userRole === 'controller'}
                      >
                        {index === 2 ? 'Requires Double Approval' : 'Execute Action'}
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Confidence & Provenance */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Data Confidence & Provenance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Overall Data Confidence</span>
                      <Badge variant="outline" className="text-green-600 bg-green-50">
                        {trainData.confidence_sources.data_confidence}%
                      </Badge>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium mb-2">Active Sources</p>
                      <div className="flex flex-wrap gap-2">
                        {trainData.confidence_sources.sources.map((source, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            <CheckCircle2 className="w-3 h-3 mr-1 text-green-500" />
                            {source}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    {trainData.confidence_sources.missing_sources.length > 0 && (
                      <div>
                        <p className="text-sm font-medium mb-2">Missing Sources</p>
                        <div className="flex flex-wrap gap-2">
                          {trainData.confidence_sources.missing_sources.map((source, index) => (
                            <Badge key={index} variant="outline" className="text-xs text-amber-600">
                              <Timer className="w-3 h-3 mr-1 text-amber-500" />
                              {source}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <FileText className="w-4 h-4 mr-2" />
              Create Incident Report
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
            <Button variant="outline" size="sm">
              <Pin className="w-4 h-4 mr-2" />
              Pin to Watchlist
            </Button>
          </div>
          
          <Button onClick={onClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}