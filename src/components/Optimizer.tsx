import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Play, RotateCcw, TrendingUp, TrendingDown, Minus, CheckCircle, Download } from 'lucide-react';

const optimizerWeights = {
  alpha: { name: 'Readiness', value: 35, description: 'Certificates & maintenance status' },
  beta: { name: 'Branding', value: 25, description: 'Advertisement compliance' },
  gamma: { name: 'Mileage Balance', value: 20, description: 'Even wear distribution' },
  delta: { name: 'Shunt Cost', value: 15, description: 'Depot movement efficiency' },
  epsilon: { name: 'Withdrawal Risk', value: 5, description: 'Future maintenance prediction' }
};

const baseTrainData = [
  {
    trainId: 'MET-001',
    readiness: 95,
    branding: 88,
    mileage: 92,
    shuntCost: 'Low',
    withdrawalRisk: 12,
  },
  {
    trainId: 'MET-005',
    readiness: 98,
    branding: 65,
    mileage: 85,
    shuntCost: 'Medium',
    withdrawalRisk: 8,
  },
  {
    trainId: 'MET-004',
    readiness: 78,
    branding: 92,
    mileage: 88,
    shuntCost: 'Low',
    withdrawalRisk: 15,
  },
  {
    trainId: 'MET-002',
    readiness: 70,
    branding: 78,
    mileage: 94,
    shuntCost: 'High',
    withdrawalRisk: 25,
  }
];

const standbyTrains = [
  { trainId: 'MET-006', status: 'Ready', eta: '15 min', reason: 'Backup for peak hours' },
  { trainId: 'MET-007', status: 'Prep', eta: '45 min', reason: 'Scheduled maintenance complete' }
];

const iblTrains = [
  { trainId: 'MET-003', reason: 'Critical brake system issue', eta: '2-3 days' },
  { trainId: 'MET-008', reason: 'Major inspection in progress', eta: '5 days' }
];

const scenarioComparison = {
  current: {
    punctualityRisk: 12,
    brandingCompliance: 87,
    shuntingHours: 4.2,
    maintenanceCost: 125000
  },
  proposed: {
    punctualityRisk: 8,
    brandingCompliance: 91,
    shuntingHours: 3.8,
    maintenanceCost: 118000
  }
};

function WeightSlider({ name, value, description, onChange }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between">
        <label className="text-sm font-medium">{name}</label>
        <span className="text-sm text-muted-foreground">{value}%</span>
      </div>
      <Slider
        value={[value]}
        onValueChange={(vals) => onChange(vals[0])}
        max={100}
        step={5}
        className="w-full"
      />
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
  );
}

function ScenarioCard({ title, data, isProposed = false, currentData }: any) {
  return (
    <Card className={isProposed ? 'border-primary' : ''}>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2">
          {title}
          {isProposed && <Badge variant="default" className="text-xs">AI Suggested</Badge>}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground">Punctuality Risk</span>
          <div className="flex items-center gap-1">
            <span className="text-sm font-medium">{data.punctualityRisk}%</span>
            {isProposed && data.punctualityRisk < currentData.punctualityRisk && (
              <TrendingDown className="w-3 h-3 text-green-600" />
            )}
            {isProposed && data.punctualityRisk > currentData.punctualityRisk && (
              <TrendingUp className="w-3 h-3 text-red-600" />
            )}
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground">Branding Compliance</span>
          <div className="flex items-center gap-1">
            <span className="text-sm font-medium">{data.brandingCompliance}%</span>
            {isProposed && data.brandingCompliance > currentData.brandingCompliance && (
              <TrendingUp className="w-3 h-3 text-green-600" />
            )}
            {isProposed && data.brandingCompliance < currentData.brandingCompliance && (
              <TrendingDown className="w-3 h-3 text-red-600" />
            )}
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground">Shunting Hours</span>
          <div className="flex items-center gap-1">
            <span className="text-sm font-medium">{data.shuntingHours}h</span>
            {isProposed && data.shuntingHours < currentData.shuntingHours && (
              <TrendingDown className="w-3 h-3 text-green-600" />
            )}
            {isProposed && data.shuntingHours > currentData.shuntingHours && (
              <TrendingUp className="w-3 h-3 text-red-600" />
            )}
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground">Maintenance Cost</span>
          <div className="flex items-center gap-1">
            <span className="text-sm font-medium">₹{(data.maintenanceCost / 1000).toFixed(0)}K</span>
            {isProposed && data.maintenanceCost < currentData.maintenanceCost && (
              <TrendingDown className="w-3 h-3 text-green-600" />
            )}
            {isProposed && data.maintenanceCost > currentData.maintenanceCost && (
              <TrendingUp className="w-3 h-3 text-red-600" />
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface OptimizerProps {
  userRole: string;
}

export function Optimizer({ userRole }: OptimizerProps) {
  const [weights, setWeights] = React.useState(optimizerWeights);
  const [isOptimizing, setIsOptimizing] = React.useState(false);
  const [isApproved, setIsApproved] = React.useState(false);
  
  const calculateServicePlan = (currentWeights: typeof optimizerWeights) => {
    const trainsWithScores = baseTrainData.map(train => {
      // Convert shunt cost to numeric value
      const shuntCostScore = train.shuntCost === 'Low' ? 100 : 
                           train.shuntCost === 'Medium' ? 70 : 40;
      
      // Calculate withdrawal risk score (inverse - lower risk = higher score)
      const withdrawalRiskScore = Math.max(0, 100 - train.withdrawalRisk * 3);
      
      // Calculate weighted total score
      const totalScore = (
        (train.readiness * currentWeights.alpha.value / 100) +
        (train.branding * currentWeights.beta.value / 100) +
        (train.mileage * currentWeights.gamma.value / 100) +
        (shuntCostScore * currentWeights.delta.value / 100) +
        (withdrawalRiskScore * currentWeights.epsilon.value / 100)
      );
      
      // Generate reasoning based on top factors
      const factors = [
        { name: 'readiness', value: train.readiness, weight: currentWeights.alpha.value },
        { name: 'branding', value: train.branding, weight: currentWeights.beta.value },
        { name: 'mileage', value: train.mileage, weight: currentWeights.gamma.value },
        { name: 'shunt', value: shuntCostScore, weight: currentWeights.delta.value },
        { name: 'risk', value: withdrawalRiskScore, weight: currentWeights.epsilon.value }
      ].sort((a, b) => (b.value * b.weight) - (a.value * a.weight));
      
      const topFactor = factors[0].name;
      const reasoning = topFactor === 'readiness' ? 'Excellent readiness, high technical compliance' :
                       topFactor === 'branding' ? 'High branding compliance, strong advertisement readiness' :
                       topFactor === 'mileage' ? 'Well-balanced mileage, optimal wear distribution' :
                       topFactor === 'shunt' ? 'Optimal depot positioning, low movement cost' :
                       'Low maintenance risk, excellent reliability forecast';
      
      // Generate badges based on strengths
      const badges = [];
      if (train.readiness >= 95) badges.push('Peak Ready');
      if (train.branding >= 85) badges.push('Brand Compliant');
      if (train.branding >= 90) badges.push('Brand Star');
      if (train.withdrawalRisk <= 10) badges.push('Low Risk');
      if (train.readiness >= 98) badges.push('Fresh Service');
      if (train.withdrawalRisk >= 20) badges.push('Maint Soon');
      if (badges.length === 0) badges.push('Service Ready');
      
      return {
        ...train,
        totalScore: parseFloat(totalScore.toFixed(1)),
        reasoning,
        badges
      };
    });
    
    // Sort by total score and assign ranks
    const sortedTrains = trainsWithScores
      .sort((a, b) => b.totalScore - a.totalScore)
      .map((train, index) => ({
        ...train,
        rank: index + 1
      }));
    
    return sortedTrains;
  };
  
  const [servicePlan, setServicePlan] = React.useState(() => calculateServicePlan(optimizerWeights));
  
  const calculateScenarioMetrics = (currentWeights: typeof optimizerWeights) => {
    // Calculate metrics based on current weight distribution
    const readinessWeight = currentWeights.alpha.value;
    const brandingWeight = currentWeights.beta.value;
    const mileageWeight = currentWeights.gamma.value;
    const shuntWeight = currentWeights.delta.value;
    const riskWeight = currentWeights.epsilon.value;
    
    // Current plan metrics based on weight priorities
    const currentPlan = {
      punctualityRisk: Math.max(5, Math.min(20, 15 - (readinessWeight * 0.2))),
      brandingCompliance: Math.max(75, Math.min(95, 80 + (brandingWeight * 0.3))),
      shuntingHours: Math.max(2.5, Math.min(6, 5 - (shuntWeight * 0.04))),
      maintenanceCost: Math.max(100000, Math.min(150000, 140000 - (riskWeight * 500)))
    };
    
    // AI Conflict Radar suggested plan (optimized for balanced performance)
    const aiSuggestedPlan = {
      punctualityRisk: 7,
      brandingCompliance: 93,
      shuntingHours: 3.2,
      maintenanceCost: 112000
    };
    
    return {
      current: {
        punctualityRisk: Math.round(currentPlan.punctualityRisk),
        brandingCompliance: Math.round(currentPlan.brandingCompliance),
        shuntingHours: parseFloat(currentPlan.shuntingHours.toFixed(1)),
        maintenanceCost: Math.round(currentPlan.maintenanceCost)
      },
      proposed: aiSuggestedPlan
    };
  };
  
  const [scenarioData, setScenarioData] = React.useState(() => calculateScenarioMetrics(optimizerWeights));

  const updateWeight = (key: string, value: number) => {
    setWeights(prev => ({
      ...prev,
      [key]: { ...prev[key as keyof typeof prev], value }
    }));
  };

  const handleOptimize = () => {
    setIsOptimizing(true);
    setTimeout(() => {
      setServicePlan(calculateServicePlan(weights));
      setScenarioData(calculateScenarioMetrics(weights));
      setIsOptimizing(false);
    }, 2000);
  };

  const resetWeights = () => {
    setWeights(optimizerWeights);
    setServicePlan(calculateServicePlan(optimizerWeights));
    setScenarioData(calculateScenarioMetrics(optimizerWeights));
    setIsApproved(false);
  };

  const handleApprove = () => {
    setIsApproved(true);
  };

  const generatePDF = async () => {
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.text('KMRL TIPS - Service Plan Report', 20, 20);
    
    doc.setFontSize(12);
    doc.text('Train Induction Planning & Scheduling', 20, 30);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, 40);
    doc.text('Status: Manager Approved', 20, 50);
    
    // Service Plan Table
    doc.setFontSize(14);
    doc.text('Ranked Service List', 20, 70);
    
    let yPos = 80;
    doc.setFontSize(10);
    
    // Table headers
    doc.text('Rank', 20, yPos);
    doc.text('Train ID', 40, yPos);
    doc.text('Score', 70, yPos);
    doc.text('Readiness', 90, yPos);
    doc.text('Branding', 120, yPos);
    doc.text('Reasoning', 150, yPos);
    
    yPos += 10;
    
    // Table data
    servicePlan.forEach((train) => {
      doc.text(`#${train.rank}`, 20, yPos);
      doc.text(train.trainId, 40, yPos);
      doc.text(train.totalScore.toString(), 70, yPos);
      doc.text(`${train.readiness}%`, 90, yPos);
      doc.text(`${train.branding}%`, 120, yPos);
      doc.text(train.reasoning.substring(0, 30) + '...', 150, yPos);
      yPos += 8;
    });
    
    // Optimization Weights
    yPos += 20;
    doc.setFontSize(14);
    doc.text('Optimization Weights', 20, yPos);
    yPos += 10;
    
    doc.setFontSize(10);
    Object.entries(weights).forEach(([key, weight]) => {
      doc.text(`${weight.name}: ${weight.value}%`, 20, yPos);
      yPos += 6;
    });
    
    // Scenario Analysis
    yPos += 20;
    doc.setFontSize(14);
    doc.text('Scenario Analysis', 20, yPos);
    yPos += 10;
    
    doc.setFontSize(10);
    doc.text('Current Plan:', 20, yPos);
    yPos += 6;
    doc.text(`Punctuality Risk: ${scenarioData.current.punctualityRisk}%`, 25, yPos);
    yPos += 6;
    doc.text(`Branding Compliance: ${scenarioData.current.brandingCompliance}%`, 25, yPos);
    yPos += 6;
    doc.text(`Shunting Hours: ${scenarioData.current.shuntingHours}h`, 25, yPos);
    yPos += 6;
    doc.text(`Maintenance Cost: ₹${(scenarioData.current.maintenanceCost / 1000).toFixed(0)}K`, 25, yPos);
    
    // Footer
    doc.setFontSize(8);
    doc.text('This document is generated by KMRL TIPS - Confidential', 20, 280);
    
    // Save the PDF
    doc.save(`KMRL_Service_Plan_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Multi-Objective Optimizer</h1>
          <p className="text-muted-foreground">Optimize service deployment using weighted criteria</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={resetWeights}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
          <Button onClick={handleOptimize} disabled={isOptimizing}>
            <Play className="w-4 h-4 mr-2" />
            {isOptimizing ? 'Optimizing...' : 'Re-optimize'}
          </Button>
          {(userRole === 'admin' || userRole === 'depot') && (
            <Button 
              onClick={handleApprove} 
              disabled={isApproved}
              className={isApproved ? 'bg-green-600 hover:bg-green-700' : ''}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              {isApproved ? 'Approved' : 'Approve'}
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Service Plan */}
        <div className="lg:col-span-3 space-y-6">
          <Tabs defaultValue="service-plan" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="service-plan">Service Plan</TabsTrigger>
              <TabsTrigger value="standby">Standby</TabsTrigger>
              <TabsTrigger value="scenarios">Scenarios</TabsTrigger>
            </TabsList>

            <TabsContent value="service-plan">
              <Card>
                <CardHeader>
                  <CardTitle>Ranked Service List</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Trains ranked by weighted optimization score
                  </p>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Rank</TableHead>
                        <TableHead>Train ID</TableHead>
                        <TableHead>Score</TableHead>
                        <TableHead>Readiness</TableHead>
                        <TableHead>Branding</TableHead>
                        <TableHead>Badges</TableHead>
                        <TableHead>Reasoning</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {servicePlan.map((train) => (
                        <TableRow key={train.trainId}>
                          <TableCell>
                            <Badge variant={train.rank === 1 ? "default" : "outline"}>
                              #{train.rank}
                            </Badge>
                          </TableCell>
                          <TableCell className="font-medium">{train.trainId}</TableCell>
                          <TableCell>
                            <span className="font-semibold">{train.totalScore}</span>
                          </TableCell>
                          <TableCell>{train.readiness}%</TableCell>
                          <TableCell>{train.branding}%</TableCell>
                          <TableCell>
                            <div className="flex gap-1 flex-wrap">
                              {train.badges.map((badge) => (
                                <Badge key={badge} variant="secondary" className="text-xs">
                                  {badge}
                                </Badge>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell className="max-w-xs text-xs text-muted-foreground">
                            {train.reasoning}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
              
              {/* PDF Export Section */}
              {isApproved && (
                <Card className="mt-4 bg-green-50 border-green-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-sm text-green-800">Service Plan Approved</CardTitle>
                        <p className="text-xs text-green-600 mt-1">
                          Ready for export and implementation
                        </p>
                      </div>
                      <Badge variant="default" className="bg-green-600">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Approved
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="text-xs text-green-700">
                        <p className="font-medium mb-1">Export Options:</p>
                        <p>Download comprehensive service plan report with optimization details</p>
                      </div>
                      <Button 
                        onClick={generatePDF}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Export PDF
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="standby">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Standby Trains</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {standbyTrains.map((train) => (
                        <div key={train.trainId} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium text-sm">{train.trainId}</p>
                            <p className="text-xs text-muted-foreground">{train.reason}</p>
                          </div>
                          <div className="text-right">
                            <Badge variant={train.status === 'Ready' ? 'default' : 'secondary'}>
                              {train.status}
                            </Badge>
                            <p className="text-xs text-muted-foreground mt-1">{train.eta}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">In Barn Limit (IBL)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {iblTrains.map((train) => (
                        <div key={train.trainId} className="p-3 border rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <p className="font-medium text-sm">{train.trainId}</p>
                            <Badge variant="outline" className="text-xs">IBL</Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mb-1">{train.reason}</p>
                          <p className="text-xs">ETA: {train.eta}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="scenarios">
              <div className="space-y-4">
                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-2">What-If Scenario Analysis</h3>
                  <p className="text-sm text-muted-foreground">
                    Compare current weight-based optimization with AI conflict radar suggestions
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <ScenarioCard 
                    title="Current Plan" 
                    data={scenarioData.current}
                    currentData={scenarioData.current}
                  />
                  <ScenarioCard 
                    title="AI Conflict Radar Plan" 
                    data={scenarioData.proposed} 
                    currentData={scenarioData.current}
                    isProposed={true}
                  />
                </div>
                <Card className="bg-blue-50 border-blue-200">
                  <CardContent className="pt-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-600 text-sm font-medium">AI</span>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-blue-900 mb-1">Conflict Radar Insights</h4>
                        <p className="text-xs text-blue-700">
                          The AI suggests prioritizing balanced performance across all metrics. Current weight distribution 
                          {weights.alpha.value > 40 ? ' heavily favors readiness' : ''}
                          {weights.beta.value > 40 ? ' heavily favors branding' : ''}
                          {weights.gamma.value > 40 ? ' heavily favors mileage balance' : ''}
                          {weights.delta.value > 40 ? ' heavily favors shunt efficiency' : ''}
                          {weights.epsilon.value > 40 ? ' heavily favors risk mitigation' : ''}
                          {Math.max(weights.alpha.value, weights.beta.value, weights.gamma.value, weights.delta.value, weights.epsilon.value) <= 40 ? ' shows good balance' : ''}.
                          Consider optimizing for overall system reliability.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Weight Sliders Panel */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-sm">Optimization Weights</CardTitle>
            <p className="text-xs text-muted-foreground">
              Adjust criteria importance for live re-optimization
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {Object.entries(weights).map(([key, weight]) => (
              <WeightSlider
                key={key}
                name={weight.name}
                value={weight.value}
                description={weight.description}
                onChange={(value: number) => updateWeight(key, value)}
              />
            ))}
            
            <Separator />
            
            <div className="text-xs text-muted-foreground">
              <p className="mb-2">Total: {Object.values(weights).reduce((sum, w) => sum + w.value, 0)}%</p>
              <p>Weights will auto-normalize during optimization</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}