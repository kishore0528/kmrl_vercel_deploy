import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { RefreshCw, Train, Activity, Thermometer } from 'lucide-react';
import { Train3DViewerModal } from './Train3DViewerModal';
// Using placeholder logo - replace with actual KMRL logo
const kmrlLogo = "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=64&h=64&fit=crop&crop=center";

const trainStatuses = [
  { id: 'T001', status: 'running', note: 'On Line 1 till 23:00', technicalNote: 'Normal operation', line: 1 },
  { id: 'T002', status: 'running', note: 'On Line 1 till 22:30', technicalNote: 'Normal operation', line: 1 },
  { id: 'T003', status: 'standby', note: 'Standby at Aluva Depot', technicalNote: 'Systems check complete', line: null },
  { id: 'T004', status: 'running', note: 'On Line 1 till 23:15', technicalNote: 'Normal operation', line: 1 },
  { id: 'T005', status: 'maintenance', note: 'Bogie check ongoing', technicalNote: 'Bogie check ongoing', line: null },
  { id: 'T006', status: 'running', note: 'On Line 1 till 22:45', technicalNote: 'Normal operation', line: 1 },
  { id: 'T007', status: 'standby', note: 'Ready for deployment', technicalNote: 'Ready for service', line: null },
  { id: 'T008', status: 'running', note: 'On Line 1 till 23:30', technicalNote: 'Normal operation', line: 1 },
  { id: 'T009', status: 'maintenance', note: 'HVAC system service', technicalNote: 'HVAC system service', line: null },
  { id: 'T010', status: 'running', note: 'On Line 1 till 23:00', technicalNote: 'Normal operation', line: 1 },
  { id: 'T011', status: 'standby', note: 'Backup for peak hours', technicalNote: 'Systems nominal', line: null },
  { id: 'T012', status: 'running', note: 'On Line 1 till 22:30', technicalNote: 'Normal operation', line: 1 },
  { id: 'T013', status: 'running', note: 'On Line 1 till 23:15', technicalNote: 'Normal operation', line: 1 },
  { id: 'T014', status: 'maintenance', note: 'Brake system inspection', technicalNote: 'Brake system inspection', line: null },
  { id: 'T015', status: 'running', note: 'On Line 1 till 22:45', technicalNote: 'Normal operation', line: 1 },
  { id: 'T016', status: 'standby', note: 'Standby at Aluva Depot', technicalNote: 'Systems check complete', line: null },
  { id: 'T017', status: 'running', note: 'On Line 1 till 23:30', technicalNote: 'Normal operation', line: 1 },
  { id: 'T018', status: 'running', note: 'On Line 1 till 23:00', technicalNote: 'Normal operation', line: 1 },
  { id: 'T019', status: 'maintenance', note: 'Interior cleaning', technicalNote: 'Interior cleaning', line: null },
  { id: 'T020', status: 'running', note: 'On Line 1 till 22:30', technicalNote: 'Normal operation', line: 1 },
  { id: 'T021', status: 'standby', note: 'Ready for deployment', technicalNote: 'Ready for service', line: null },
  { id: 'T022', status: 'running', note: 'On Line 1 till 23:15', technicalNote: 'Normal operation', line: 1 },
  { id: 'T023', status: 'running', note: 'On Line 1 till 22:45', technicalNote: 'Normal operation', line: 1 },
  { id: 'T024', status: 'maintenance', note: 'Door sensor calibration', technicalNote: 'Door sensor calibration', line: null },
  { id: 'T025', status: 'running', note: 'On Line 1 till 23:30', technicalNote: 'Normal operation', line: 1 }
];

const statusConfig = {
  running: {
    label: 'Running',
    icon: '🟢',
    bgColor: 'bg-green-100',
    textColor: 'text-green-800',
    borderColor: 'border-green-200'
  },
  standby: {
    label: 'Standby',
    icon: '🟡',
    bgColor: 'bg-yellow-100',
    textColor: 'text-yellow-800',
    borderColor: 'border-yellow-200'
  },
  maintenance: {
    label: 'Maintenance',
    icon: '🔴',
    bgColor: 'bg-red-100',
    textColor: 'text-red-800',
    borderColor: 'border-red-200'
  }
};

interface CurrentRunningStatusProps {
  userRole: string;
}

export function CurrentRunningStatus({ userRole }: CurrentRunningStatusProps) {
  const [filter, setFilter] = React.useState<string>('all');
  const [lastUpdated, setLastUpdated] = React.useState(new Date());
  const [selectedTrain, setSelectedTrain] = React.useState<typeof trainStatuses[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  
  // Live telemetry data for running trains only
  const [liveTrainData, setLiveTrainData] = React.useState<Record<string, {speed: number, temperature: number}>>({});

  // Generate and update live data for running trains only
  React.useEffect(() => {
    const updateLiveData = () => {
      const runningTrains = trainStatuses.filter(train => train.status === 'running');
      const newData: Record<string, {speed: number, temperature: number}> = {};
      
      runningTrains.forEach(train => {
        newData[train.id] = {
          speed: Math.round(35 + Math.sin(Date.now() * 0.001 + train.id.charCodeAt(2)) * 20 + Math.random() * 10),
          temperature: Math.round(65 + Math.sin(Date.now() * 0.0008 + train.id.charCodeAt(2)) * 8 + Math.random() * 5)
        };
      });
      
      setLiveTrainData(newData);
    };

    // Initial update
    updateLiveData();
    
    // Update every 3 seconds for running trains
    const interval = setInterval(updateLiveData, 3000);
    
    return () => clearInterval(interval);
  }, []);

  const filteredTrains = React.useMemo(() => {
    if (filter === 'all') return trainStatuses;
    return trainStatuses.filter(train => train.status === filter);
  }, [filter]);

  const statusCounts = React.useMemo(() => {
    return {
      running: trainStatuses.filter(t => t.status === 'running').length,
      standby: trainStatuses.filter(t => t.status === 'standby').length,
      maintenance: trainStatuses.filter(t => t.status === 'maintenance').length
    };
  }, []);

  const handleRefresh = () => {
    setLastUpdated(new Date());
    // In a real app, this would trigger a data refresh
  };

  const handleTrainClick = (train: typeof trainStatuses[0]) => {
    setSelectedTrain(train);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTrain(null);
  };

  // Role-based restrictions
  const isReadOnly = userRole === 'controller';
  const showTechnicalNotesOnly = userRole === 'depot';

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-IN', { 
      hour: '2-digit', 
      minute: '2-digit',
      timeZone: 'Asia/Kolkata'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header Bar */}
      <div className="bg-white shadow-sm rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-white shadow-md flex items-center justify-center p-2">
              <img
                src={kmrlLogo}
                alt="KMRL Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Train Status Snapshot – 21:00 hrs</h1>
              <p className="text-gray-600">Real-time from Depot & OCC feeds</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right text-sm text-gray-500">
              <p>Last updated: {formatTime(lastUpdated)}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              className="flex items-center gap-2"
              disabled={isReadOnly}
              title={isReadOnly ? "Restricted – Admin Only" : "Refresh data"}
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-sm font-medium text-gray-700 mr-2">Filter:</span>
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('all')}
          className={filter === 'all' ? 'bg-green-600 hover:bg-green-700' : ''}
        >
          All ({trainStatuses.length})
        </Button>
        <Button
          variant={filter === 'running' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('running')}
          className={filter === 'running' ? 'bg-green-600 hover:bg-green-700' : ''}
        >
          🟢 Running ({statusCounts.running})
        </Button>
        <Button
          variant={filter === 'standby' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('standby')}
          className={filter === 'standby' ? 'bg-green-600 hover:bg-green-700' : ''}
        >
          🟡 Standby ({statusCounts.standby})
        </Button>
        <Button
          variant={filter === 'maintenance' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('maintenance')}
          className={filter === 'maintenance' ? 'bg-green-600 hover:bg-green-700' : ''}
        >
          🔴 Maintenance ({statusCounts.maintenance})
        </Button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-6">
        {filteredTrains.map((train) => {
          const config = statusConfig[train.status as keyof typeof statusConfig];
          return (
            <Card
              key={train.id}
              className={`transition-all duration-200 hover:shadow-md hover:scale-105 ${config.borderColor} border-2 cursor-pointer`}
              onClick={() => handleTrainClick(train)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900">Train {train.id}</h3>
                  <Train className="w-5 h-5 text-blue-600" />
                </div>
                
                <div className="mb-3">
                  <Badge 
                    className={`${config.bgColor} ${config.textColor} border-0 font-medium`}
                  >
                    {config.icon} {config.label}
                  </Badge>
                </div>
                
                <p className="text-sm text-gray-600 leading-relaxed">
                  {showTechnicalNotesOnly ? train.technicalNote : train.note}
                </p>
                
                {/* Live telemetry data for running trains only */}
                {train.status === 'running' && liveTrainData[train.id] && (
                  <div className="mt-3 pt-2 border-t border-gray-100">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center gap-1">
                        <Activity className="w-3 h-3 text-blue-500" />
                        <span className="text-gray-500">Speed:</span>
                        <span className="font-medium text-blue-600">{liveTrainData[train.id].speed} km/h</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Thermometer className="w-3 h-3 text-orange-500" />
                        <span className="text-gray-500">Motor:</span>
                        <span className="font-medium text-orange-600">{liveTrainData[train.id].temperature}°C</span>
                      </div>
                    </div>
                  </div>
                )}
                
                {train.line && (
                  <div className="mt-2 pt-2 border-t border-gray-100">
                    <span className="text-xs text-blue-600 font-medium">
                      Line {train.line}
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Footer */}
      <div className="bg-white shadow-sm rounded-lg p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Snapshot auto-refreshes every 5 minutes. Integrated with Maximo, IoT, and certificate ledger.
          </p>
          <div className="flex items-center gap-2">
            <Train className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-medium text-blue-600">KMRL Operations</span>
          </div>
        </div>
      </div>

      {/* 3D Train Viewer Modal */}
      <Train3DViewerModal
        train={selectedTrain}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}