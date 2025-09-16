import React from 'react';
import { Bell, Calendar, User, Settings, Database, Radar, UserCheck, Zap, 
         GitBranch, Megaphone, BookOpen, Menu, ToggleLeft, ToggleRight, AlertTriangle, Clock, Train, LogOut, ChevronDown, Wifi } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Switch } from './ui/switch';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
// Using placeholder logo - replace with actual KMRL logo
const kmrlLogo = "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=64&h=64&fit=crop&crop=center";

interface LayoutProps {
  children: React.ReactNode;
  activeModule: string;
  onModuleChange: (module: string) => void;
  sidebarCollapsed: boolean;
  onSidebarToggle: () => void;
  userRole: string;
  onLogout: () => void;
}

const modules = [
  { id: 'current-status', label: 'Current Running Status', icon: Train },
  { id: 'data-sources', label: 'Data Sources', icon: Database },
  { id: 'conflict-radar', label: 'Conflict Radar', icon: Radar },
  { id: 'manager-review', label: 'Manager Review', icon: UserCheck },
  { id: 'optimizer', label: 'Optimizer', icon: Zap },
  { id: 'shunting', label: 'Shunting Planner', icon: GitBranch },
  { id: 'iot-insights', label: 'IoT Insights & Alerts', icon: Wifi },
  { id: 'branding', label: 'Branding Scheduler', icon: Megaphone },
  { id: 'lessons', label: 'Lessons Learned', icon: BookOpen },
];

// Mock certificate expiry data for notifications
const mockExpiryNotifications = [
  {
    trainId: 'T014',
    department: 'TELECOM',
    certType: 'Telecom Cert',
    hoursRemaining: 6,
    priority: 'critical'
  },
  {
    trainId: 'T007',
    department: 'RST',
    certType: 'RST Cert',
    hoursRemaining: 48,
    priority: 'warning'
  },
  {
    trainId: 'T021',
    department: 'TRACTION',
    certType: 'Traction Cert',
    hoursRemaining: 18,
    priority: 'warning'
  }
];

export function Layout({ children, activeModule, onModuleChange, sidebarCollapsed, onSidebarToggle, userRole, onLogout }: LayoutProps) {
  const [isLiveMode, setIsLiveMode] = React.useState(true);
  
  const criticalNotifications = mockExpiryNotifications.filter(n => n.priority === 'critical').length;
  const totalNotifications = mockExpiryNotifications.length;

  // Role-based module filtering
  const getVisibleModules = () => {
    switch (userRole) {
      case 'admin':
        return modules; // Full access - all modules
      case 'depot':
        return modules.filter(module => 
          ['current-status', 'shunting', 'iot-insights'].includes(module.id)
        ); // Restricted access - only 3 modules
      case 'controller':
        return modules.filter(module => 
          module.id === 'current-status'
        ); // Read-only access - only current status
      default:
        return modules;
    }
  };

  const visibleModules = getVisibleModules();

  // Ensure active module is accessible to current role
  React.useEffect(() => {
    const isActiveModuleVisible = visibleModules.some(module => module.id === activeModule);
    if (!isActiveModuleVisible && visibleModules.length > 0) {
      onModuleChange(visibleModules[0].id);
    }
  }, [activeModule, visibleModules, onModuleChange]);

  return (
    <div className="h-screen flex bg-background">
      {/* Sidebar */}
      <div className={`bg-sidebar border-r border-sidebar-border transition-all duration-300 ${
        sidebarCollapsed ? 'w-16' : 'w-64'
      }`}>
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center p-1">
              <img
                src={kmrlLogo}
                alt="KMRL Logo"
                className="w-full h-full object-contain"
              />
            </div>
            {!sidebarCollapsed && (
              <div>
                <h1 className="font-semibold text-sm">KMRL TIPS</h1>
                <p className="text-xs text-muted-foreground">Train Induction Planning</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="p-4 space-y-2">
          {visibleModules.map((module) => {
            const Icon = module.icon;
            const isActive = activeModule === module.id;
            
            return (
              <Button
                key={module.id}
                variant={isActive ? "default" : "ghost"}
                className={`w-full justify-start ${sidebarCollapsed ? 'px-3' : 'px-3'} h-10`}
                onClick={() => onModuleChange(module.id)}
              >
                <Icon className="w-4 h-4" />
                {!sidebarCollapsed && <span className="ml-3 text-sm">{module.label}</span>}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onSidebarToggle}>
              <Menu className="w-4 h-4" />
            </Button>
            
            <Separator orientation="vertical" className="h-6" />
            
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium">Sep 4, 2025</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Live/Simulation Toggle */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Simulation</span>
              <Switch
                checked={isLiveMode}
                onCheckedChange={setIsLiveMode}
              />
              <span className="text-sm text-muted-foreground">Live</span>
              <Badge variant={isLiveMode ? "default" : "secondary"} className="ml-2">
                {isLiveMode ? "LIVE" : "SIM"}
              </Badge>
            </div>

            <Separator orientation="vertical" className="h-6" />

            {/* Enhanced Notifications */}
            <Popover>
              <PopoverTrigger asChild>
                <div className="relative">
                  <Button variant="ghost" size="sm">
                    <Bell className="w-4 h-4" />
                  </Button>
                  {totalNotifications > 0 && (
                    <Badge 
                      variant={criticalNotifications > 0 ? "destructive" : "secondary"} 
                      className="absolute -top-1 -right-1 w-5 h-5 text-xs p-0 flex items-center justify-center"
                    >
                      {totalNotifications}
                    </Badge>
                  )}
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-80" align="end">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-sm">Certificate Expiry Alerts</h3>
                    <Badge variant="outline" className="text-xs">
                      {totalNotifications} active
                    </Badge>
                  </div>
                  <Separator />
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {mockExpiryNotifications.map((notification, index) => (
                      <div 
                        key={index}
                        className={`p-2 rounded border-l-4 ${
                          notification.priority === 'critical' ? 'border-red-500 bg-red-50' :
                          notification.priority === 'warning' ? 'border-amber-500 bg-amber-50' :
                          'border-green-500 bg-green-50'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              {notification.priority === 'critical' ? (
                                <AlertTriangle className="w-3 h-3 text-red-600" />
                              ) : (
                                <Clock className="w-3 h-3 text-amber-600" />
                              )}
                              <span className="font-medium text-xs">Train {notification.trainId}</span>
                              <Badge variant="outline" className="text-xs">
                                {notification.department}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {notification.certType} expiring in{' '}
                              {notification.hoursRemaining < 24 
                                ? `${notification.hoursRemaining}h` 
                                : `${Math.floor(notification.hoursRemaining / 24)} days`
                              }
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              </PopoverContent>
            </Popover>

            {/* User Profile Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 px-3 py-2 h-auto">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <div className="text-sm text-left">
                    <div className="font-medium">
                      {userRole === 'admin' ? 'Admin User' :
                       userRole === 'depot' ? 'Depot Manager' :
                       'Station Controller'}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {userRole === 'admin' ? 'Operations Manager' :
                       userRole === 'depot' ? 'Maintenance Officer' :
                       'Observer'}
                    </div>
                  </div>
                  <ChevronDown className="w-3 h-3 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuLabel className="px-3 py-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">
                        {userRole === 'admin' ? 'Admin / OCC Supervisor' :
                         userRole === 'depot' ? 'Depot Manager' :
                         'Station Controller'}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {userRole === 'admin' ? 'Operations Manager' :
                         userRole === 'depot' ? 'Maintenance Officer' :
                         'Observer'}
                      </div>
                    </div>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${
                        userRole === 'admin' ? 'border-green-500 text-green-700' :
                        userRole === 'depot' ? 'border-amber-500 text-amber-700' :
                        'border-blue-500 text-blue-700'
                      }`}
                    >
                      {userRole === 'admin' ? 'Full Access' :
                       userRole === 'depot' ? 'Restricted' :
                       'Read-Only'}
                    </Badge>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={onLogout}
                  className="px-3 py-2 cursor-pointer focus:bg-green-500 focus:text-white"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  <span className="font-medium">Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="sm">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </div>
    </div>
  );
}