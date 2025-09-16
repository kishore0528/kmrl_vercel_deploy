import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Progress } from './ui/progress';
import { AlertTriangle, CheckCircle, Clock, IndianRupee, Eye, RefreshCw, ArrowUpDown } from 'lucide-react';

const conflictData = [
  {
    trainId: 'MET-001',
    status: 'clear',
    reason: 'All systems operational',
    riskScore: 15,
    impact: 0,
    evidence: 'All certificates valid, no open work orders',
    action: 'Deploy as scheduled',
    certificates: {
      safety: { valid: true, expires: '2025-12-15' },
      maintenance: { valid: true, expires: '2025-10-30' },
      inspection: { valid: true, expires: '2025-09-20' }
    },
    workOrders: [],
    telemetry: {
      odometer: 45623,
      vibration: 'Normal',
      hvac: 'Operational'
    }
  },
  {
    trainId: 'MET-002',
    status: 'risk',
    reason: 'Maintenance certificate expires soon',
    riskScore: 65,
    impact: 125,
    evidence: 'Maintenance cert expires in 3 days',
    action: 'Schedule maintenance or expedite',
    certificates: {
      safety: { valid: true, expires: '2025-11-20' },
      maintenance: { valid: true, expires: '2025-09-07' },
      inspection: { valid: true, expires: '2025-10-15' }
    },
    workOrders: [
      { id: 'WO-234', severity: 'medium', description: 'HVAC filter replacement' }
    ],
    telemetry: {
      odometer: 52341,
      vibration: 'Slightly elevated',
      hvac: 'Operational'
    }
  },
  {
    trainId: 'MET-003',
    status: 'blocked',
    reason: 'Critical work order open',
    riskScore: 95,
    impact: 450,
    evidence: 'P1 brake system issue, safety cert expired',
    action: 'Do not deploy - repair required',
    certificates: {
      safety: { valid: false, expires: '2025-09-01' },
      maintenance: { valid: true, expires: '2025-11-15' },
      inspection: { valid: true, expires: '2025-09-25' }
    },
    workOrders: [
      { id: 'WO-445', severity: 'critical', description: 'Brake system malfunction' },
      { id: 'WO-446', severity: 'high', description: 'Door sensor calibration' }
    ],
    telemetry: {
      odometer: 38952,
      vibration: 'High',
      hvac: 'Degraded'
    }
  },
  {
    trainId: 'MET-004',
    status: 'risk',
    reason: 'Open work orders',
    riskScore: 45,
    impact: 85,
    evidence: '2 medium priority work orders',
    action: 'Consider deferring or expedite repairs',
    certificates: {
      safety: { valid: true, expires: '2025-12-30' },
      maintenance: { valid: true, expires: '2025-10-20' },
      inspection: { valid: true, expires: '2025-09-15' }
    },
    workOrders: [
      { id: 'WO-332', severity: 'medium', description: 'Interior light replacement' },
      { id: 'WO-333', severity: 'low', description: 'Seat adjustment' }
    ],
    telemetry: {
      odometer: 41267,
      vibration: 'Normal',
      hvac: 'Operational'
    }
  },
  {
    trainId: 'MET-005',
    status: 'clear',
    reason: 'Recently serviced',
    riskScore: 10,
    impact: 0,
    evidence: 'Fresh from maintenance, all systems green',
    action: 'Preferred for deployment',
    certificates: {
      safety: { valid: true, expires: '2026-01-15' },
      maintenance: { valid: true, expires: '2025-12-10' },
      inspection: { valid: true, expires: '2025-11-05' }
    },
    workOrders: [],
    telemetry: {
      odometer: 23156,
      vibration: 'Excellent',
      hvac: 'Optimal'
    }
  }
];

function getStatusIcon(status: string) {
  switch (status) {
    case 'clear':
      return <CheckCircle className="w-4 h-4 text-green-600" />;
    case 'risk':
      return <AlertTriangle className="w-4 h-4 text-amber-500" />;
    case 'blocked':
      return <AlertTriangle className="w-4 h-4 text-red-600" />;
    default:
      return <Clock className="w-4 h-4 text-gray-400" />;
  }
}

function getStatusBadge(status: string) {
  switch (status) {
    case 'clear':
      return <Badge className="bg-green-100 text-green-800 border-green-200">🟢 CLEAR</Badge>;
    case 'risk':
      return <Badge className="bg-amber-100 text-amber-800 border-amber-200">🟠 RISK</Badge>;
    case 'blocked':
      return <Badge variant="destructive">🔴 BLOCKED</Badge>;
    default:
      return <Badge variant="outline">UNKNOWN</Badge>;
  }
}

function TrainDetailModal({ train }: { train: any }) {
  return (
    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>Train Details - {train.trainId}</DialogTitle>
      </DialogHeader>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Certificates Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Certificates Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {Object.entries(train.certificates).map(([type, cert]: [string, any]) => (
              <div key={type} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium capitalize">{type}</p>
                  <p className="text-xs text-muted-foreground">Expires: {cert.expires}</p>
                </div>
                <Badge variant={cert.valid ? "secondary" : "destructive"} className={cert.valid ? "bg-green-100 text-green-800" : ""}>
                  {cert.valid ? "Valid" : "Expired"}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Work Orders */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Open Work Orders</CardTitle>
          </CardHeader>
          <CardContent>
            {train.workOrders.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">No open work orders</p>
            ) : (
              <div className="space-y-3">
                {train.workOrders.map((wo: any) => (
                  <div key={wo.id} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm">{wo.id}</span>
                      <Badge variant={wo.severity === 'critical' ? 'destructive' : wo.severity === 'high' ? 'default' : 'secondary'}>
                        {wo.severity}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{wo.description}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Telemetry */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm">Telemetry Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <p className="text-xs text-muted-foreground">Odometer</p>
                <p className="text-lg font-semibold">{train.telemetry.odometer.toLocaleString()}</p>
                <p className="text-xs">km</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <p className="text-xs text-muted-foreground">Vibration</p>
                <p className="text-lg font-semibold">{train.telemetry.vibration}</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <p className="text-xs text-muted-foreground">HVAC</p>
                <p className="text-lg font-semibold">{train.telemetry.hvac}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Explanation */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm">AI Risk Assessment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-sm mb-2">Why flagged?</h4>
                <p className="text-sm text-muted-foreground">{train.evidence}</p>
              </div>
              
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Risk Score</p>
                  <div className="flex items-center gap-2">
                    <Progress value={train.riskScore} className="w-20" />
                    <span className="text-sm font-medium">{train.riskScore}%</span>
                  </div>
                </div>
                
                <div>
                  <p className="text-xs text-muted-foreground">Expected Impact</p>
                  <div className="flex items-center gap-1">
                    <IndianRupee className="w-3 h-3" />
                    <span className="text-sm font-medium">{train.impact}/min</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-sm mb-2">Recommended Action</h4>
                <p className="text-sm">{train.action}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DialogContent>
  );
}

interface ConflictRadarProps {
  userRole: string;
}

export function ConflictRadar({ userRole }: ConflictRadarProps) {
  const [selectedTrain, setSelectedTrain] = React.useState<any>(null);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Conflict Radar</h1>
          <p className="text-muted-foreground">Real-time conflict detection and risk assessment for train deployment</p>
        </div>
        <Button className="flex items-center gap-2">
          <RefreshCw className="w-4 h-4" />
          Refresh
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Clear</p>
                <p className="text-2xl font-bold text-green-600">2</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">At Risk</p>
                <p className="text-2xl font-bold text-amber-500">2</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Blocked</p>
                <p className="text-2xl font-bold text-red-600">1</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Avg Risk</p>
                <p className="text-2xl font-bold">46%</p>
              </div>
              <ArrowUpDown className="w-8 h-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Conflict Table */}
      <Card>
        <CardHeader>
          <CardTitle>Train Conflict Dashboard</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Train ID</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Risk Score</TableHead>
                <TableHead>Impact (₹/min)</TableHead>
                <TableHead>Evidence</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {conflictData.map((train) => (
                <TableRow key={train.trainId}>
                  <TableCell className="font-medium">{train.trainId}</TableCell>
                  <TableCell>{getStatusBadge(train.status)}</TableCell>
                  <TableCell className="max-w-xs truncate">{train.reason}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={train.riskScore} className="w-16" />
                      <span className="text-sm">{train.riskScore}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <IndianRupee className="w-3 h-3" />
                      {train.impact}
                    </div>
                  </TableCell>
                  <TableCell className="max-w-xs truncate">{train.evidence}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" variant="outline" className="h-7 text-xs">
                            <Eye className="w-3 h-3 mr-1" />
                            View
                          </Button>
                        </DialogTrigger>
                        <TrainDetailModal train={train} />
                      </Dialog>
                      
                      {train.status === 'clear' && (
                        <Button size="sm" className="h-7 text-xs bg-green-600 hover:bg-green-700">
                          Accept
                        </Button>
                      )}
                      
                      {train.status === 'risk' && (
                        <>
                          <Button size="sm" variant="outline" className="h-7 text-xs">
                            Expedite
                          </Button>
                          <Button size="sm" variant="outline" className="h-7 text-xs">
                            Swap
                          </Button>
                        </>
                      )}
                      
                      {train.status === 'blocked' && (
                        <Button size="sm" variant="destructive" className="h-7 text-xs" disabled>
                          Blocked
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}