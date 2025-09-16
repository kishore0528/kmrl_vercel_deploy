import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Slider } from './ui/slider';
import { 
  X, 
  AlertTriangle, 
  Clock, 
  MapPin, 
  Settings, 
  Eye,
  Zap,
  Wrench,
  Calendar,
  Gauge
} from 'lucide-react';

interface Train {
  id: string;
  status: string;
  note: string;
  technicalNote: string;
  line: number | null;
}

interface DigitalTwinModalProps {
  train: Train | null;
  isOpen: boolean;
  onClose: () => void;
  userRole: string;
}

export function DigitalTwinModal({ train, isOpen, onClose, userRole }: DigitalTwinModalProps) {
  const [activeView, setActiveView] = React.useState('overview');
  const [timelinePosition, setTimelinePosition] = React.useState([50]);
  const [activeTab, setActiveTab] = React.useState('details');

  if (!isOpen || !train) return null;

  const statusConfig = {
    running: {
      label: 'Running',
      color: 'bg-green-500',
      textColor: 'text-green-700',
      bgColor: 'bg-green-50'
    },
    standby: {
      label: 'Standby',
      color: 'bg-yellow-500',
      textColor: 'text-yellow-700',
      bgColor: 'bg-yellow-50'
    },
    maintenance: {
      label: 'Maintenance',
      color: 'bg-red-500',
      textColor: 'text-red-700',
      bgColor: 'bg-red-50'
    }
  };

  const config = statusConfig[train.status as keyof typeof statusConfig];

  // Mock data for demonstration
  const trainDetails = {
    mileage: '45,230 km',
    lastCertUpdate: '2024-09-12',
    nextMaintenance: '2024-09-20',
    batteryLevel: 85,
    doorStatus: 'All functional',
    hvacStatus: 'Normal',
    brakingSystem: 'Optimal'
  };

  const conflicts = [
    { id: 1, type: 'warning', message: 'Door sensor calibration due in 2 days', severity: 'medium' },
    { id: 2, type: 'info', message: 'Scheduled maintenance window: 02:00-05:00', severity: 'low' }
  ];

  const metroStations = [
    { name: 'Aluva', position: 0, type: 'depot' },
    { name: 'Pulinchodu', position: 10, type: 'station' },
    { name: 'Companypadi', position: 20, type: 'station' },
    { name: 'Ambattukavu', position: 30, type: 'station' },
    { name: 'Muttom', position: 40, type: 'station' },
    { name: 'Kalamassery', position: 50, type: 'station' },
    { name: 'CUSAT', position: 60, type: 'station' },
    { name: 'Pathadipalam', position: 70, type: 'station' },
    { name: 'Edappally', position: 80, type: 'station' },
    { name: 'Changampuzha Park', position: 90, type: 'station' },
    { name: 'Palarivattom', position: 100, type: 'occ' }
  ];

  const trainPosition = 65; // Current position on the line

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="w-[95vw] h-[95vh] bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col">
        {/* Title Bar */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-green-50">
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${config.color}`}></div>
            <h2 className="text-xl font-semibold text-gray-900">
              Train {train.id} – Digital Twin View
            </h2>
            <Badge className={`${config.bgColor} ${config.textColor} border-0`}>
              {config.label}
            </Badge>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="hover:bg-red-50 hover:text-red-600 rounded-full w-8 h-8 p-0"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Central 3D Viewport */}
          <div className="flex-1 flex flex-col bg-gray-900">
            {/* 3D Digital Twin Placeholder */}
            <div className="flex-1 relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 overflow-hidden">
              {/* Grid pattern overlay */}
              <div className="absolute inset-0 opacity-10">
                <div className="grid grid-cols-12 grid-rows-8 h-full">
                  {Array.from({ length: 96 }).map((_, i) => (
                    <div key={i} className="border border-cyan-400/20"></div>
                  ))}
                </div>
              </div>
              
              {/* 3D Placeholder Content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-64 h-32 bg-gradient-to-r from-cyan-400/20 to-green-400/20 rounded-lg border border-cyan-400/30 flex items-center justify-center">
                    <div className="text-cyan-300">
                      <Zap className="w-8 h-8 mx-auto mb-2" />
                      <p className="text-sm font-medium">3D Digital Twin View</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-cyan-300 text-xs">
                    <p className="opacity-75">Unity/Unreal Engine Integration Placeholder</p>
                    <p className="opacity-50">Real-time IoT sensor data visualization</p>
                  </div>
                </div>
              </div>

              {/* Status overlays on 3D view */}
              <div className="absolute top-4 left-4 space-y-2">
                <div className="bg-black/60 backdrop-blur-sm rounded-lg p-2 text-xs text-green-400 border border-green-400/30">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    Real-time tracking active
                  </div>
                </div>
                <div className="bg-black/60 backdrop-blur-sm rounded-lg p-2 text-xs text-cyan-400 border border-cyan-400/30">
                  IoT sensors: 247/247 online
                </div>
              </div>
            </div>

            {/* Metro Line Map at bottom of viewport */}
            <div className="h-24 bg-gray-800 border-t border-gray-700 p-4">
              <div className="h-full relative">
                <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
                  <span>Kochi Metro Line 1</span>
                  <span>Real-time position tracking</span>
                </div>
                
                {/* Metro Line */}
                <div className="relative h-2 bg-gray-700 rounded-full">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-green-500 rounded-full"></div>
                  
                  {/* Train position */}
                  <div 
                    className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-yellow-400 rounded-full border-2 border-white shadow-lg animate-pulse"
                    style={{ left: `${trainPosition}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-xs px-2 py-1 rounded whitespace-nowrap font-medium">
                      Train {train.id}
                    </div>
                  </div>
                  
                  {/* Station markers */}
                  {metroStations.map((station) => (
                    <div
                      key={station.name}
                      className={`absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full border border-gray-400 ${
                        station.type === 'depot' ? 'bg-red-400' : 
                        station.type === 'occ' ? 'bg-blue-400' : 'bg-gray-400'
                      }`}
                      style={{ left: `${station.position}%` }}
                      title={station.name}
                    ></div>
                  ))}
                </div>
                
                {/* Station labels */}
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Aluva (Depot)</span>
                  <span>Palarivattom (OCC)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side Panel */}
          <div className="w-80 border-l border-gray-200 bg-gray-50 flex flex-col">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
              <TabsList className="grid w-full grid-cols-3 m-4 mb-2">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="alerts">Alerts</TabsTrigger>
                <TabsTrigger value="actions">Actions</TabsTrigger>
              </TabsList>

              {/* Train Details Tab */}
              <TabsContent value="details" className="flex-1 overflow-auto p-4 pt-2">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Gauge className="w-4 h-4 text-blue-600" />
                      Train Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <label className="text-gray-500">Train ID</label>
                        <p className="font-medium">{train.id}</p>
                      </div>
                      <div>
                        <label className="text-gray-500">Status</label>
                        <p className={`font-medium ${config.textColor}`}>{config.label}</p>
                      </div>
                      <div>
                        <label className="text-gray-500">Mileage</label>
                        <p className="font-medium">{trainDetails.mileage}</p>
                      </div>
                      <div>
                        <label className="text-gray-500">Line</label>
                        <p className="font-medium">{train.line ? `Line ${train.line}` : 'N/A'}</p>
                      </div>
                      <div>
                        <label className="text-gray-500">Last Cert Update</label>
                        <p className="font-medium">{trainDetails.lastCertUpdate}</p>
                      </div>
                      <div>
                        <label className="text-gray-500">Next Maintenance</label>
                        <p className="font-medium">{trainDetails.nextMaintenance}</p>
                      </div>
                    </div>

                    <div className="space-y-3 pt-2 border-t">
                      <div>
                        <label className="text-gray-500 text-sm">Battery Level</label>
                        <div className="flex items-center gap-2 mt-1">
                          <Progress value={trainDetails.batteryLevel} className="flex-1" />
                          <span className="text-sm font-medium">{trainDetails.batteryLevel}%</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Doors: OK</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>HVAC: Normal</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Brakes: Optimal</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Systems: OK</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Alerts Tab */}
              <TabsContent value="alerts" className="flex-1 overflow-auto p-4 pt-2">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      Warnings & Conflicts
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {conflicts.map((conflict) => (
                      <div key={conflict.id} className={`p-3 rounded-lg border-l-4 ${
                        conflict.severity === 'medium' ? 'bg-yellow-50 border-yellow-400' : 'bg-blue-50 border-blue-400'
                      }`}>
                        <div className="flex items-start gap-2">
                          <AlertTriangle className={`w-4 h-4 mt-0.5 ${
                            conflict.severity === 'medium' ? 'text-yellow-600' : 'text-blue-600'
                          }`} />
                          <div className="flex-1">
                            <p className="text-sm text-gray-800">{conflict.message}</p>
                            <p className={`text-xs mt-1 ${
                              conflict.severity === 'medium' ? 'text-yellow-600' : 'text-blue-600'
                            }`}>
                              {conflict.severity === 'medium' ? 'Medium Priority' : 'Low Priority'}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {conflicts.length === 0 && (
                      <div className="text-center text-gray-500 py-8">
                        <AlertTriangle className="w-8 h-8 mx-auto mb-2 opacity-30" />
                        <p>No active alerts</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Actions Tab */}
              <TabsContent value="actions" className="flex-1 overflow-auto p-4 pt-2">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Settings className="w-4 h-4 text-gray-600" />
                      Train Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {userRole !== 'controller' && (
                      <>
                        <Button 
                          variant="outline" 
                          className="w-full justify-start" 
                          disabled
                        >
                          <MapPin className="w-4 h-4 mr-2" />
                          Send to Depot
                        </Button>
                        <Button 
                          variant="outline" 
                          className="w-full justify-start" 
                          disabled
                        >
                          <Wrench className="w-4 h-4 mr-2" />
                          Reassign Branding
                        </Button>
                        <Button 
                          variant="outline" 
                          className="w-full justify-start" 
                          disabled
                        >
                          <Calendar className="w-4 h-4 mr-2" />
                          Override Plan
                        </Button>
                      </>
                    )}
                    
                    <div className="pt-2 border-t text-xs text-gray-500">
                      {userRole === 'controller' ? 
                        'Actions restricted for Station Controllers' : 
                        'Actions disabled in prototype mode'
                      }
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <div className="flex items-center justify-between gap-4">
            {/* View Controls */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600 mr-2">View:</span>
              <Button
                variant={activeView === 'overview' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActiveView('overview')}
                className="text-xs"
              >
                <Eye className="w-3 h-3 mr-1" />
                Overview
              </Button>
              <Button
                variant={activeView === 'interior' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActiveView('interior')}
                className="text-xs"
                disabled
              >
                Interior
              </Button>
              <Button
                variant={activeView === 'bogie' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActiveView('bogie')}
                className="text-xs"
                disabled
              >
                Bogie View
              </Button>
            </div>

            {/* Time Scrubber */}
            <div className="flex items-center gap-3 flex-1 max-w-md">
              <span className="text-sm text-gray-600 whitespace-nowrap">Timeline:</span>
              <div className="flex-1">
                <Slider
                  value={timelinePosition}
                  onValueChange={setTimelinePosition}
                  max={100}
                  step={1}
                  className="w-full"
                />
              </div>
              <span className="text-xs text-gray-500 whitespace-nowrap">
                {Math.round(timelinePosition[0])}%
              </span>
            </div>

            {/* Time Display */}
            <div className="text-right text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>21:45 IST</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}