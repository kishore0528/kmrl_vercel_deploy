import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { 
  RefreshCw, 
  Play, 
  Pause, 
  MapPin, 
  Box, 
  Layers,
  TrendingUp,
  AlertTriangle,
  Clock,
  Eye,
  BarChart3,
  Gauge,
  Zap,
  Thermometer,
  Activity,
  Disc,
  Users,
  Filter,
  ChevronUp,
  ChevronDown,
  ExternalLink,
  Download,
  Pin,
  Wifi,
  Search
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { TrainIoTDrilldownModal } from './TrainIoTDrilldownModal';

interface IoTInsightsAlertsProps {
  userRole: string;
}

// Sample IoT data
const sampleTrains = [
  {
    train_id: 'T014',
    readiness_score: 72,
    p_withdrawal: 0.82,
    last_updated: '20:55',
    confidence: 'high',
    top_alerts: ['Vibration spike detected', 'Motor temp elevated'],
    position: { line: 'Line 1', km: 12.4 },
    status: 'running'
  },
  {
    train_id: 'T007',
    readiness_score: 94,
    p_withdrawal: 0.12,
    last_updated: '20:55',
    confidence: 'high',
    top_alerts: [],
    position: { line: 'Line 1', km: 8.1 },
    status: 'running'
  },
  {
    train_id: 'T021',
    readiness_score: 85,
    p_withdrawal: 0.35,
    last_updated: '20:54',
    confidence: 'medium',
    top_alerts: ['Brake pad wear warning'],
    position: { line: 'Line 2', km: 15.7 },
    status: 'standby'
  }
];

const sampleTelemetry = {
  speed_kmph: { value: 65, delta: '+2.3', trend: 'up' },
  motor_temp_C: { value: 78, delta: '+1.5', trend: 'up' },
  vibration_rms_g: { value: 0.12, delta: '+0.03', trend: 'up' },
  brake_pad_mm: { value: 8.5, delta: '-0.2', trend: 'down' }
};

const sampleAlerts = [
  {
    id: 'A001',
    severity: 'critical',
    time: '20:31',
    train_id: 'T014',
    reason: 'Vibration threshold exceeded',
    confidence: 94,
    correlated: true
  },
  {
    id: 'A002',
    severity: 'warning',
    time: '20:28',
    train_id: 'T021',
    reason: 'Brake pad wear approaching limit',
    confidence: 87,
    correlated: false
  },
  {
    id: 'A003',
    severity: 'info',
    time: '20:15',
    train_id: 'T007',
    reason: 'Door cycle count milestone',
    confidence: 99,
    correlated: false
  }
];

const sampleCorrelations = [
  {
    pattern: 'Vibration → Inverter Fault',
    confidence: 0.92,
    action: 'Schedule immediate inspection'
  },
  {
    pattern: 'Motor Temp → Cooling System',
    confidence: 0.78,
    action: 'Check cooling system'
  }
];

const passengerHeatmap = [
  { station: 'Aluva', count: 120, capacity: 200 },
  { station: 'Puzhuthivakkam', count: 85, capacity: 200 },
  { station: 'Companypady', count: 156, capacity: 200 },
  { station: 'Ambattukavu', count: 178, capacity: 200 }
];

export function IoTInsightsAlerts({ userRole }: IoTInsightsAlertsProps) {
  const [selectedTrain, setSelectedTrain] = React.useState<string | null>(null);
  const [trainSearchInput, setTrainSearchInput] = React.useState('');
  const [viewMode, setViewMode] = React.useState('map');
  const [timeRange, setTimeRange] = React.useState('15m');
  const [isPlaying, setIsPlaying] = React.useState(true);
  const [selectedLine, setSelectedLine] = React.useState('all');
  const [selectedStatus, setSelectedStatus] = React.useState('all');
  const [selectedSeverity, setSelectedSeverity] = React.useState('all');
  const [confidenceFilter, setConfidenceFilter] = React.useState('all');

  // Live data state for charts
  const [liveData, setLiveData] = React.useState({
    speed: [],
    temperature: []
  });

  // Handle train selection
  const handleTrainSearch = () => {
    if (trainSearchInput.trim()) {
      setSelectedTrain(trainSearchInput.trim().toUpperCase());
    }
  };

  const getTrainSeed = (trainId: string) => {
    return trainId ? trainId.charCodeAt(trainId.length - 1) : 0;
  };

  // Generate initial data and simulate live updates
  React.useEffect(() => {
    const generateInitialData = () => {
      const now = Date.now();
      const speedData = [];
      const tempData = [];
      const trainSeed = selectedTrain ? getTrainSeed(selectedTrain) : 0;
      
      for (let i = 14; i >= 0; i--) {
        const timestamp = now - (i * 60000); // 1 minute intervals
        const time = new Date(timestamp).toLocaleTimeString('en-US', { 
          hour12: false, 
          hour: '2-digit', 
          minute: '2-digit' 
        });
        
        speedData.push({
          time,
          timestamp,
          value: Math.round(45 + Math.sin(i * 0.5 + trainSeed * 0.1) * 15 + Math.random() * 8)
        });
        
        tempData.push({
          time,
          timestamp,
          value: Math.round(65 + Math.sin(i * 0.3 + trainSeed * 0.1) * 10 + Math.random() * 5)
        });
      }
      
      setLiveData({ speed: speedData, temperature: tempData });
    };

    generateInitialData();

    // Simulate live updates every 3 seconds
    const interval = setInterval(() => {
      if (isPlaying) {
        setLiveData(prev => {
          const now = Date.now();
          const time = new Date(now).toLocaleTimeString('en-US', { 
            hour12: false, 
            hour: '2-digit', 
            minute: '2-digit' 
          });
          const trainSeed = selectedTrain ? getTrainSeed(selectedTrain) : 0;

          const newSpeedData = [...prev.speed.slice(1), {
            time,
            timestamp: now,
            value: Math.round(45 + Math.sin(Date.now() * 0.001 + trainSeed * 0.1) * 15 + Math.random() * 8)
          }];

          const newTempData = [...prev.temperature.slice(1), {
            time,
            timestamp: now,
            value: Math.round(65 + Math.sin(Date.now() * 0.0008 + trainSeed * 0.1) * 10 + Math.random() * 5)
          }];

          return {
            speed: newSpeedData,
            temperature: newTempData
          };
        });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isPlaying, selectedTrain]);

  const getLastUpdatedColor = (lastUpdated: string) => {
    const now = new Date();
    const updated = new Date();
    updated.setHours(parseInt(lastUpdated.split(':')[0]));
    updated.setMinutes(parseInt(lastUpdated.split(':')[1]));
    
    const diffMinutes = Math.abs(now.getTime() - updated.getTime()) / (1000 * 60);
    
    if (diffMinutes < 0.5) return 'text-green-600';
    if (diffMinutes < 3) return 'text-amber-600';
    return 'text-red-600';
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500';
      case 'warning': return 'bg-amber-500';
      case 'info': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600 bg-green-50';
    if (confidence >= 70) return 'text-amber-600 bg-amber-50';
    return 'text-red-600 bg-red-50';
  };

  const SparklineChart = ({ data, color }: { data: any; color: string }) => (
    <div className="flex items-center gap-2">
      <div className={`w-16 h-8 bg-gradient-to-r ${color} rounded opacity-20`}></div>
      <div className="flex flex-col">
        <span className="font-medium">{data.value}</span>
        <span className={`text-xs ${data.trend === 'up' ? 'text-red-500' : 'text-green-500'}`}>
          {data.delta}
        </span>
      </div>
      <Button variant="ghost" size="sm" className="p-1">
        <ChevronUp className="w-3 h-3" />
      </Button>
    </div>
  );

  const GaugeWidget = ({ value, max, label, color }: { value: number; max: number; label: string; color: string }) => (
    <div className="text-center">
      <div className="relative w-16 h-16 mx-auto mb-2">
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
            strokeDashoffset={`${2 * Math.PI * 28 * (1 - value / max)}`}
            className={color}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-medium">{value}</span>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );

  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
            <Wifi className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold">
              IoT Insights & Alerts — Live{selectedTrain && ` | Train ${selectedTrain}`}
            </h1>
            <p className="text-sm text-muted-foreground">
              {selectedTrain 
                ? `Real-time telemetry data for Train ${selectedTrain}` 
                : 'Real-time train telemetry and predictive analytics'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Train Selection */}
          <div className="flex items-center gap-2">
            <Input
              placeholder="Enter train number (e.g., T014)"
              value={trainSearchInput}
              onChange={(e) => setTrainSearchInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleTrainSearch();
                }
              }}
              className="w-48"
            />
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleTrainSearch}
              disabled={!trainSearchInput.trim()}
            >
              <Search className="w-4 h-4" />
            </Button>
            {selectedTrain && (
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  setSelectedTrain(null);
                  setTrainSearchInput('');
                }}
              >
                Clear
              </Button>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-muted-foreground">Last updated 20:55 IST</span>
          </div>
          
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="5m">5 min</SelectItem>
              <SelectItem value="15m">15 min</SelectItem>
              <SelectItem value="1h">1 hour</SelectItem>
              <SelectItem value="24h">24 hour</SelectItem>
              <SelectItem value="custom">Custom</SelectItem>
            </SelectContent>
          </Select>
          
          <Button 
            variant={isPlaying ? "default" : "outline"} 
            size="sm"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Left Column - Filters & Legend */}
        <div className="col-span-2 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Line</label>
                <Select value={selectedLine} onValueChange={setSelectedLine}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Lines</SelectItem>
                    <SelectItem value="line1">Line 1</SelectItem>
                    <SelectItem value="line2">Line 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-sm font-medium mb-2 block">Status</label>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="running">Running</SelectItem>
                    <SelectItem value="standby">Standby</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-sm font-medium mb-2 block">Severity</label>
                <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Severity</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="warning">Warning</SelectItem>
                    <SelectItem value="info">Info</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-sm font-medium mb-2 block">Data Confidence</label>
                <Select value={confidenceFilter} onValueChange={setConfidenceFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Confidence</SelectItem>
                    <SelectItem value="high">High (&gt;90%)</SelectItem>
                    <SelectItem value="medium">Medium (70-90%)</SelectItem>
                    <SelectItem value="low">Low (&lt;70%)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Legend</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">STATUS</p>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-xs">Running</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                    <span className="text-xs">Standby</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-xs">Maintenance</span>
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">SENSORS</p>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Activity className="w-3 h-3" />
                    <span className="text-xs">Vibration</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Thermometer className="w-3 h-3" />
                    <span className="text-xs">Temperature</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Disc className="w-3 h-3" />
                    <span className="text-xs">Brake System</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-3 h-3" />
                    <span className="text-xs">Energy</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Center Column - Operational Canvas */}
        <div className="col-span-7 space-y-4">
          {/* Map/Twin Hero Section */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button 
                    variant={viewMode === 'map' ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setViewMode('map')}
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    Map View
                  </Button>
                  <Button 
                    variant={viewMode === 'twin' ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setViewMode('twin')}
                  >
                    <Box className="w-4 h-4 mr-2" />
                    Twin View
                  </Button>
                  <Button 
                    variant={viewMode === 'schematic' ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setViewMode('schematic')}
                  >
                    <Layers className="w-4 h-4 mr-2" />
                    Schematic
                  </Button>
                </div>
                
                <div className="flex items-center gap-4 text-xs">
                  {selectedTrain ? (
                    <>
                      <div className="flex items-center gap-1">
                        <Activity className="w-3 h-3 text-blue-500" />
                        <span>Train {selectedTrain} Selected</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Gauge className="w-3 h-3 text-green-500" />
                        <span>Status: {selectedTrain.includes('014') || selectedTrain.includes('021') ? 'Running' : 'Active'}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-red-500" />
                        <span>2 Unscheduled Withdrawals</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3 text-amber-500" />
                        <span>1 Critical Alert</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Gauge className="w-3 h-3 text-blue-500" />
                        <span>Avg p_withdrawal: 0.43</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64 rounded-lg overflow-hidden border border-blue-200">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d46843.61143983567!2d76.26973755469855!3d9.998447517981058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d532ed41e8f%3A0x4b82c54cb11a4989!2sKochi%20Metro%20Rail%20Ltd!5e0!3m2!1sen!2sin!4v1758001917069!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{border: 0}} 
                  allowFullScreen={true}
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title={viewMode === 'map' ? 'Interactive Metro Map' : viewMode === 'twin' ? '3D Digital Twin' : 'System Schematic'}
                />
              </div>
            </CardContent>
          </Card>

          {/* Time-series Panel */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">
                Live Telemetry{selectedTrain && ` - Train ${selectedTrain}`}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-6">
                <div className="text-center">
                  <p className="text-xs text-muted-foreground mb-2">Speed (km/h)</p>
                  <SparklineChart 
                    data={{
                      value: liveData.speed[liveData.speed.length - 1]?.value || sampleTelemetry.speed_kmph.value,
                      delta: selectedTrain ? '+1.2' : sampleTelemetry.speed_kmph.delta,
                      trend: selectedTrain ? 'up' : sampleTelemetry.speed_kmph.trend
                    }} 
                    color="from-blue-200 to-blue-300" 
                  />
                </div>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground mb-2">Motor Temp (°C)</p>
                  <SparklineChart 
                    data={{
                      value: liveData.temperature[liveData.temperature.length - 1]?.value || sampleTelemetry.motor_temp_C.value,
                      delta: selectedTrain ? '+0.8' : sampleTelemetry.motor_temp_C.delta,
                      trend: selectedTrain ? 'up' : sampleTelemetry.motor_temp_C.trend
                    }} 
                    color="from-red-200 to-red-300" 
                  />
                </div>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground mb-2">Vibration (RMS g)</p>
                  <SparklineChart 
                    data={selectedTrain ? {
                      value: 0.08 + (getTrainSeed(selectedTrain) % 5) * 0.01,
                      delta: '+0.01',
                      trend: 'up'
                    } : sampleTelemetry.vibration_rms_g} 
                    color="from-orange-200 to-orange-300" 
                  />
                </div>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground mb-2">Brake Pad (mm)</p>
                  <SparklineChart 
                    data={selectedTrain ? {
                      value: 8.2 + (getTrainSeed(selectedTrain) % 3) * 0.1,
                      delta: '-0.1',
                      trend: 'down'
                    } : sampleTelemetry.brake_pad_mm} 
                    color="from-green-200 to-green-300" 
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Energy & Passenger Strip */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">
                  Live Telemetry Data{selectedTrain && ` - Train ${selectedTrain}`}
                </CardTitle>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-muted-foreground">Live</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    <Clock className="w-3 h-3 mr-1" />
                    {new Date().toLocaleTimeString()}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium">Train Speed (km/h)</h4>
                    <div className="flex items-center gap-2">
                      <Activity className="w-4 h-4 text-blue-500" />
                      <span className="text-lg font-bold text-blue-600">
                        {liveData.speed[liveData.speed.length - 1]?.value || 0}
                      </span>
                    </div>
                  </div>
                  <div className="h-32 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={liveData.speed}>
                        <XAxis 
                          dataKey="time" 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 10 }}
                          interval="preserveStartEnd"
                        />
                        <YAxis 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 10 }}
                          domain={[0, 80]}
                        />
                        <Tooltip 
                          labelFormatter={(value) => `Time: ${value}`}
                          formatter={(value) => [`${value} km/h`, 'Speed']}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="value" 
                          stroke="#0073e6" 
                          strokeWidth={2}
                          dot={false}
                          animationDuration={300}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Last updated: {new Date(liveData.speed[liveData.speed.length - 1]?.timestamp || Date.now()).toLocaleTimeString()}
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium">Motor Temperature (°C)</h4>
                    <div className="flex items-center gap-2">
                      <Thermometer className="w-4 h-4 text-orange-500" />
                      <span className="text-lg font-bold text-orange-600">
                        {liveData.temperature[liveData.temperature.length - 1]?.value || 0}
                      </span>
                    </div>
                  </div>
                  <div className="h-32 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={liveData.temperature}>
                        <XAxis 
                          dataKey="time" 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 10 }}
                          interval="preserveStartEnd"
                        />
                        <YAxis 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 10 }}
                          domain={[20, 100]}
                        />
                        <Tooltip 
                          labelFormatter={(value) => `Time: ${value}`}
                          formatter={(value) => [`${value}°C`, 'Temperature']}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="value" 
                          stroke="#f97316" 
                          strokeWidth={2}
                          dot={false}
                          animationDuration={300}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Last updated: {new Date(liveData.temperature[liveData.temperature.length - 1]?.timestamp || Date.now()).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Alerts & Logs */}
        <div className="col-span-3 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center justify-between">
                Active Alerts{selectedTrain && ` - Train ${selectedTrain}`}
                <Badge variant="outline">
                  {selectedTrain 
                    ? sampleAlerts.filter(alert => alert.train_id === selectedTrain).length
                    : sampleAlerts.length}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {sampleAlerts
                .filter(alert => !selectedTrain || alert.train_id === selectedTrain)
                .map((alert, index) => (
                <div key={index} className="border rounded-lg p-3 space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${getSeverityColor(alert.severity)}`}></div>
                      <span className="text-xs text-muted-foreground">{alert.time}</span>
                      <Badge variant="outline" className="text-xs">{alert.train_id}</Badge>
                    </div>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${getConfidenceColor(alert.confidence)}`}
                    >
                      {alert.confidence}%
                    </Badge>
                  </div>
                  <p className="text-sm">{alert.reason}</p>
                  <div className="flex items-center justify-between">
                    {alert.correlated && (
                      <Badge variant="secondary" className="text-xs">
                        Correlated
                      </Badge>
                    )}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="ml-auto"
                      onClick={() => setSelectedTrain(alert.train_id)}
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      View
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Event Correlation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {sampleCorrelations.map((correlation, index) => (
                <div key={index} className="border rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{correlation.pattern}</span>
                    <Badge variant="outline" className="text-xs">
                      {Math.round(correlation.confidence * 100)}%
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{correlation.action}</p>
                  <Button variant="outline" size="sm" className="w-full">
                    Apply Suggestion
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Audit Log</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span>Override approved - T014</span>
                  <span className="text-muted-foreground">20:30</span>
                </div>
                <div className="flex justify-between">
                  <span>Threshold update - Vibration</span>
                  <span className="text-muted-foreground">20:15</span>
                </div>
                <div className="flex justify-between">
                  <span>Manual withdrawal - T008</span>
                  <span className="text-muted-foreground">19:45</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Train IoT Drilldown Modal */}
      {selectedTrain && (
        <TrainIoTDrilldownModal
          trainId={selectedTrain}
          isOpen={!!selectedTrain}
          onClose={() => setSelectedTrain(null)}
          userRole={userRole}
        />
      )}
    </div>
  );
}