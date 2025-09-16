import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Train, Wrench, CheckCircle, AlertCircle, Eye, Play, Pause, SkipForward, RotateCcw, Search, Clock, Zap } from 'lucide-react';

// Train data with IoT status
const trainData = [
  { id: 'T001', bay: 'A1', status: 'ready', departure: '14:30', sequence: 1, category: 'Service Ready', maintenance: null },
  { id: 'T002', bay: 'A2', status: 'ready', departure: '14:45', sequence: 2, category: 'Service Ready', maintenance: null },
  { id: 'T003', bay: 'A3', status: 'ready', departure: '15:00', sequence: 3, category: 'Service Ready', maintenance: null },
  { id: 'T004', bay: 'A4', status: 'ready', departure: '15:15', sequence: 4, category: 'Service Ready', maintenance: null },
  { id: 'T005', bay: 'A5', status: 'ready', departure: '15:30', sequence: 5, category: 'Service Ready', maintenance: null },
  { id: 'T006', bay: 'A6', status: 'ready', departure: '15:45', sequence: 6, category: 'Service Ready', maintenance: null },
  { id: 'T007', bay: 'A7', status: 'ready', departure: '16:00', sequence: 7, category: 'Service Ready', maintenance: null },
  { id: 'T008', bay: 'A8', status: 'ready', departure: '16:15', sequence: 8, category: 'Service Ready', maintenance: null },
  { id: 'T009', bay: 'B1', status: 'ready', departure: '16:30', sequence: 9, category: 'Service Ready', maintenance: null },
  { id: 'T010', bay: 'B2', status: 'ready', departure: '16:45', sequence: 10, category: 'Service Ready', maintenance: null },
  { id: 'T011', bay: 'B3', status: 'ready', departure: '17:00', sequence: 11, category: 'Service Ready', maintenance: null },
  { id: 'T012', bay: 'B4', status: 'ready', departure: '17:15', sequence: 12, category: 'Service Ready', maintenance: null },
  { id: 'T013', bay: 'B5', status: 'ready', departure: '17:30', sequence: 13, category: 'Service Ready', maintenance: null },
  { id: 'T014', bay: 'B6', status: 'ready', departure: '17:45', sequence: 14, category: 'Service Ready', maintenance: null },
  { id: 'T015', bay: 'B7', status: 'ready', departure: '18:00', sequence: 15, category: 'Service Ready', maintenance: null },

  // Workshop trains
  { id: 'T016', bay: 'C1', status: 'workshop', departure: null, sequence: null, category: 'Workshop', maintenance: 'repair' },
  { id: 'T017', bay: 'C2', status: 'workshop', departure: null, sequence: null, category: 'Workshop', maintenance: 'inspection' },
  { id: 'T018', bay: 'C3', status: 'workshop', departure: null, sequence: null, category: 'Workshop', maintenance: 'cleaning' },
  { id: 'T019', bay: 'C4', status: 'workshop', departure: null, sequence: null, category: 'Workshop', maintenance: 'repair' },
  { id: 'T020', bay: 'C5', status: 'workshop', departure: null, sequence: null, category: 'Workshop', maintenance: 'inspection' },
  { id: 'T021', bay: 'C6', status: 'workshop', departure: null, sequence: null, category: 'Workshop', maintenance: 'cleaning' },
  { id: 'T022', bay: 'C7', status: 'workshop', departure: null, sequence: null, category: 'Workshop', maintenance: 'repair' },

  // Reserve trains
  { id: 'T023', bay: 'C8', status: 'reserve', departure: null, sequence: null, category: 'Available Reserve', maintenance: null },
  { id: 'T024', bay: 'A9', status: 'reserve', departure: null, sequence: null, category: 'Available Reserve', maintenance: null },
  { id: 'T025', bay: 'B8', status: 'reserve', departure: null, sequence: null, category: 'Available Reserve', maintenance: null },
];

// Depot bay layout (A1-C8)
const depotBays = [
  // Service Lines A
  { id: 'A1', train: 'T001', section: 'service' }, { id: 'A2', train: 'T002', section: 'service' },
  { id: 'A3', train: 'T003', section: 'service' }, { id: 'A4', train: 'T004', section: 'service' },
  { id: 'A5', train: 'T005', section: 'service' }, { id: 'A6', train: 'T006', section: 'service' },
  { id: 'A7', train: 'T007', section: 'service' }, { id: 'A8', train: 'T008', section: 'service' },
  
  // Maintenance Lines B
  { id: 'B1', train: 'T009', section: 'maintenance' }, { id: 'B2', train: 'T010', section: 'maintenance' },
  { id: 'B3', train: 'T011', section: 'maintenance' }, { id: 'B4', train: 'T012', section: 'maintenance' },
  { id: 'B5', train: 'T013', section: 'maintenance' }, { id: 'B6', train: 'T014', section: 'maintenance' },
  { id: 'B7', train: 'T015', section: 'maintenance' }, { id: 'B8', train: 'T025', section: 'reserve' },
  
  // Stabling Lines C
  { id: 'C1', train: 'T016', section: 'workshop' }, { id: 'C2', train: 'T017', section: 'workshop' },
  { id: 'C3', train: 'T018', section: 'workshop' }, { id: 'C4', train: 'T019', section: 'workshop' },
  { id: 'C5', train: 'T020', section: 'workshop' }, { id: 'C6', train: 'T021', section: 'workshop' },
  { id: 'C7', train: 'T022', section: 'workshop' }, { id: 'C8', train: 'T023', section: 'reserve' },
];

// Helper functions
function getStatusColor(status: string) {
  switch (status) {
    case 'ready': return 'bg-green-500';
    case 'workshop': return 'bg-orange-500';
    case 'reserve': return 'bg-gray-500';
    case 'blocked': return 'bg-red-500';
    default: return 'bg-gray-400';
  }
}

function getMaintenanceIcon(maintenance: string | null) {
  if (!maintenance) return null;
  switch (maintenance) {
    case 'repair': return '🔧';
    case 'inspection': return '🔍';
    case 'cleaning': return '🧹';
    default: return '🔧';
  }
}

function getBayColor(section: string) {
  switch (section) {
    case 'service': return 'border-green-200 bg-green-50';
    case 'maintenance': return 'border-orange-200 bg-orange-50';
    case 'workshop': return 'border-orange-300 bg-orange-100';
    case 'reserve': return 'border-gray-200 bg-gray-50';
    default: return 'border-gray-200 bg-gray-50';
  }
}

// Components
function KPICard({ title, value, icon, color, isClickable, onClick, isActive }: any) {
  return (
    <Card 
      className={`${isClickable ? 'cursor-pointer transition-all hover:shadow-lg' : ''} ${isActive ? 'ring-2 ring-primary' : ''}`}
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold mb-1">{value}</p>
            <p className={`text-sm ${color === 'green' ? 'text-green-600' : color === 'orange' ? 'text-orange-600' : color === 'gray' ? 'text-gray-600' : 'text-red-600'}`}>
              {title}
            </p>
          </div>
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${color === 'green' ? 'bg-green-500' : color === 'orange' ? 'bg-orange-500' : color === 'gray' ? 'bg-gray-500' : 'bg-red-500'}`}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function TrainTile({ train, isDragging, onDragStart, onDragEnd, isHighlighted }: any) {
  const statusColor = getStatusColor(train.status);
  const maintenanceIcon = getMaintenanceIcon(train.maintenance);

  return (
    <div
      draggable
      onDragStart={() => onDragStart(train)}
      onDragEnd={onDragEnd}
      className={`
        relative p-3 rounded-lg border-2 cursor-move transition-all
        ${isDragging ? 'opacity-50 scale-95' : 'hover:shadow-md'}
        ${isHighlighted ? 'ring-2 ring-blue-400' : ''}
        ${train.status === 'ready' ? 'border-green-200 bg-green-50' : 
          train.status === 'workshop' ? 'border-orange-200 bg-orange-50' : 
          train.status === 'reserve' ? 'border-gray-200 bg-gray-50' : 
          'border-red-200 bg-red-50'}
      `}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="font-bold text-lg">{train.id}</div>
        <div className={`w-3 h-3 rounded-full ${statusColor}`}></div>
      </div>
      
      <div className="text-xs text-muted-foreground mb-1">{train.bay}</div>
      
      {train.sequence && (
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-xs">#{train.sequence}</Badge>
          <span className="text-xs font-medium">{train.departure}</span>
        </div>
      )}
      
      {maintenanceIcon && (
        <div className="absolute top-1 right-1 text-xs">{maintenanceIcon}</div>
      )}
    </div>
  );
}

function DepotMapBay({ bay, highlightedTrain, onHover }: any) {
  const train = trainData.find(t => t.id === bay.train);
  const isHighlighted = highlightedTrain === bay.train;
  
  return (
    <div
      className={`
        relative p-2 rounded border-2 text-center text-xs transition-all cursor-pointer
        ${getBayColor(bay.section)}
        ${isHighlighted ? 'ring-2 ring-blue-400 scale-105' : 'hover:shadow-sm'}
      `}
      onMouseEnter={() => onHover(bay.train)}
      onMouseLeave={() => onHover(null)}
    >
      <div className="font-medium mb-1">{bay.id}</div>
      {train && (
        <>
          <div className="font-bold text-sm">{train.id}</div>
          <div className={`w-2 h-2 rounded-full mx-auto mt-1 ${getStatusColor(train.status)}`}></div>
          {train.maintenance && (
            <div className="text-xs mt-1">{getMaintenanceIcon(train.maintenance)}</div>
          )}
        </>
      )}
    </div>
  );
}

interface ShuntingPlannerProps {
  userRole: string;
}

export function ShuntingPlanner({ userRole }: ShuntingPlannerProps) {
  const [activeFilter, setActiveFilter] = React.useState<string | null>(null);
  const [draggedTrain, setDraggedTrain] = React.useState(null);
  const [highlightedTrain, setHighlightedTrain] = React.useState<string | null>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [playbackProgress, setPlaybackProgress] = React.useState(0);
  const [serviceSequence, setServiceSequence] = React.useState(
    trainData.filter(t => t.status === 'ready').sort((a, b) => (a.sequence || 0) - (b.sequence || 0))
  );

  // Calculate KPIs
  const readyTrains = trainData.filter(t => t.status === 'ready').length;
  const workshopTrains = trainData.filter(t => t.status === 'workshop').length;
  const reserveTrains = trainData.filter(t => t.status === 'reserve').length;
  const blockedTrains = trainData.filter(t => t.status === 'blocked').length;

  // Filter trains based on active filter
  const getFilteredTrains = () => {
    if (!activeFilter) return trainData;
    return trainData.filter(train => {
      switch (activeFilter) {
        case 'ready': return train.status === 'ready';
        case 'workshop': return train.status === 'workshop';
        case 'reserve': return train.status === 'reserve';
        case 'blocked': return train.status === 'blocked';
        default: return true;
      }
    });
  };

  const handleKPIClick = (filter: string) => {
    setActiveFilter(activeFilter === filter ? null : filter);
  };

  const handleDragStart = (train: any) => {
    setDraggedTrain(train);
  };

  const handleDragEnd = () => {
    setDraggedTrain(null);
  };

  const handlePlayback = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      const interval = setInterval(() => {
        setPlaybackProgress(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            clearInterval(interval);
            return 0;
          }
          return prev + 2;
        });
      }, 100);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setPlaybackProgress(0);
  };

  // Role-based view filtering
  const getVisibleTrains = () => {
    const filtered = getFilteredTrains();
    switch (userRole) {
      case 'maintenance':
        return filtered.filter(t => t.status === 'workshop' || t.status === 'reserve');
      case 'controller':
        return serviceSequence.slice(0, 5); // Next 5 departures only
      default:
        return filtered;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold mb-2">🚦 Shunting Planner</h1>
          <p className="text-muted-foreground">Modern depot management with IoT integration</p>
        </div>
        <div className="flex items-center gap-2">
          {userRole === 'depot' && (
            <Badge variant="secondary" className="flex items-center gap-1">
              <CheckCircle className="w-3 h-3" />
              Supervisor Mode
            </Badge>
          )}
        </div>
      </div>

      {/* Top Section - KPI Strip */}
      <div className="grid grid-cols-4 gap-6">
        <KPICard
          title="Ready for Departure"
          value={readyTrains}
          icon={<Train className="w-6 h-6 text-white" />}
          color="green"
          isClickable
          onClick={() => handleKPIClick('ready')}
          isActive={activeFilter === 'ready'}
        />
        <KPICard
          title="Workshop"
          value={workshopTrains}
          icon={<Wrench className="w-6 h-6 text-white" />}
          color="orange"
          isClickable
          onClick={() => handleKPIClick('workshop')}
          isActive={activeFilter === 'workshop'}
        />
        <KPICard
          title="Available Reserve"
          value={reserveTrains}
          icon={<Eye className="w-6 h-6 text-white" />}
          color="gray"
          isClickable
          onClick={() => handleKPIClick('reserve')}
          isActive={activeFilter === 'reserve'}
        />
        <KPICard
          title="Blocked"
          value={blockedTrains}
          icon={<AlertCircle className="w-6 h-6 text-white" />}
          color="red"
          isClickable
          onClick={() => handleKPIClick('blocked')}
          isActive={activeFilter === 'blocked'}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Middle Section - Train Sequencer */}
        <div className="lg:col-span-3 space-y-6">
          {/* Service Line Sequence */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Train className="w-5 h-5" />
                Service Line Sequence
              </CardTitle>
              <p className="text-sm text-muted-foreground">Trains in departure order</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 gap-3">
                {serviceSequence.slice(0, 15).map((train) => (
                  <TrainTile
                    key={train.id}
                    train={train}
                    isDragging={draggedTrain?.id === train.id}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                    isHighlighted={highlightedTrain === train.id}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Workshop/Reserve Pool */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="w-5 h-5" />
                Workshop & Reserve Pool
              </CardTitle>
              <p className="text-sm text-muted-foreground">Available for sequencing</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-6 gap-3">
                {trainData.filter(t => t.status === 'workshop' || t.status === 'reserve').map((train) => (
                  <TrainTile
                    key={train.id}
                    train={train}
                    isDragging={draggedTrain?.id === train.id}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                    isHighlighted={highlightedTrain === train.id}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Bottom Section - Animated Playback Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Movement Playback Timeline
              </CardTitle>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePlayback}
                  disabled={userRole === 'maintenance'}
                >
                  {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                  {isPlaying ? 'Pause' : 'Play'}
                </Button>
                <Button variant="outline" size="sm" onClick={handleReset}>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
                <Button size="sm" disabled={userRole !== 'depot'}>
                  <SkipForward className="w-4 h-4 mr-2" />
                  Execute
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground min-w-0">2-Hour Window</span>
                  <Progress value={playbackProgress} className="flex-1" />
                  <span className="text-sm font-medium min-w-0">{Math.round(playbackProgress)}%</span>
                </div>
                
                {isPlaying && (
                  <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg">
                    <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                    <div className="text-sm text-blue-700">
                      <span className="font-medium">Live Animation:</span> T{String(Math.floor(playbackProgress / 7) + 1).padStart(3, '0')} moving to service position
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Section - Depot Map */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-sm">Depot Layout Map</CardTitle>
            <p className="text-xs text-muted-foreground">Bays A1-C8</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Service Lines A */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-green-500 rounded"></div>
                  <span className="text-xs font-medium text-green-700">Service (A1-A8)</span>
                </div>
                <div className="grid grid-cols-4 gap-1">
                  {depotBays.filter(bay => bay.id.startsWith('A')).map((bay) => (
                    <DepotMapBay
                      key={bay.id}
                      bay={bay}
                      highlightedTrain={highlightedTrain}
                      onHover={setHighlightedTrain}
                    />
                  ))}
                </div>
              </div>

              {/* Maintenance Lines B */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-orange-500 rounded"></div>
                  <span className="text-xs font-medium text-orange-700">Maintenance (B1-B8)</span>
                </div>
                <div className="grid grid-cols-4 gap-1">
                  {depotBays.filter(bay => bay.id.startsWith('B')).map((bay) => (
                    <DepotMapBay
                      key={bay.id}
                      bay={bay}
                      highlightedTrain={highlightedTrain}
                      onHover={setHighlightedTrain}
                    />
                  ))}
                </div>
              </div>

              {/* Stabling Lines C */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-gray-500 rounded"></div>
                  <span className="text-xs font-medium text-gray-700">Stabling (C1-C8)</span>
                </div>
                <div className="grid grid-cols-4 gap-1">
                  {depotBays.filter(bay => bay.id.startsWith('C')).map((bay) => (
                    <DepotMapBay
                      key={bay.id}
                      bay={bay}
                      highlightedTrain={highlightedTrain}
                      onHover={setHighlightedTrain}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Maintenance Categories Legend */}
            <div className="mt-4 pt-4 border-t">
              <div className="text-xs font-medium mb-2">Maintenance Categories</div>
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <span>🔧</span>
                  <span className="text-muted-foreground">Repair</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🔍</span>
                  <span className="text-muted-foreground">Inspection</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🧹</span>
                  <span className="text-muted-foreground">Cleaning</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Role-based notifications */}
      {blockedTrains > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <div>
                <p className="font-medium text-red-800">Urgent Alert</p>
                <p className="text-sm text-red-700">
                  {blockedTrains} train{blockedTrains > 1 ? 's' : ''} blocked - Immediate attention required
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}