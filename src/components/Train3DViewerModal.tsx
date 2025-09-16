import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { X, MapPin, Calendar, Activity } from 'lucide-react';

interface Train {
  id: string;
  status: string;
  note: string;
  technicalNote: string;
  line: number | null;
}

interface Train3DViewerModalProps {
  train: Train | null;
  isOpen: boolean;
  onClose: () => void;
}

export function Train3DViewerModal({ train, isOpen, onClose }: Train3DViewerModalProps) {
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
    lastMaintenance: '2024-09-10',
    currentLocation: train.line ? `Line ${train.line} - Kalamassery Station` : 'Aluva Depot'
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl h-full max-h-[90vh] bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col relative">
        
        {/* Close Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 hover:bg-red-50 hover:text-red-600 rounded-full w-8 h-8 p-0 shadow-lg bg-white/90 backdrop-blur-sm"
        >
          <X className="w-4 h-4" />
        </Button>

        {/* Header */}
        <div className="p-6 pb-4 text-center">
          <h1 className="text-lg font-bold text-gray-900">
            Digital Twin – Metro Train Status
          </h1>
          <div className="flex items-center justify-center gap-3 mt-2">
            <span className="text-gray-600">Train {train.id}</span>
            <Badge className={`${config.bgColor} ${config.textColor} border-0`}>
              {config.label}
            </Badge>
          </div>
        </div>

        {/* 3D Viewer iFrame */}
        <div className="flex-1 mx-6 mb-4 rounded-lg overflow-hidden shadow-lg bg-gray-100">
          <iframe 
            src='https://my.spline.design/untitled-kE2BkOdIlSrH7THNIloRlQmy/' 
            frameBorder='0' 
            width='100%' 
            height='100%'
            className="min-h-[400px] w-full"
            title={`3D Model of Train ${train.id}`}
          />
        </div>

        {/* Train Details Panel */}
        <div className="p-6 pt-0">
          <Card className="shadow-sm bg-gray-50">
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Status */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center">
                    <Activity className={`w-5 h-5 ${config.textColor}`} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Status</p>
                    <p className={`font-medium ${config.textColor}`}>
                      {config.label}
                    </p>
                  </div>
                </div>

                {/* Last Maintenance */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Last Maintenance</p>
                    <p className="font-medium text-gray-900">
                      {trainDetails.lastMaintenance}
                    </p>
                  </div>
                </div>

                {/* Current Location */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Current Location</p>
                    <p className="font-medium text-gray-900">
                      {trainDetails.currentLocation}
                    </p>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Technical Note:</span> {train.technicalNote}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mobile Responsive Notice */}
        <div className="md:hidden p-4 bg-blue-50 text-center">
          <p className="text-sm text-blue-700">
            Rotate device to landscape for better 3D viewing experience
          </p>
        </div>
      </div>
    </div>
  );
}