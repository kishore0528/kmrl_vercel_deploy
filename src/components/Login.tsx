import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Shield, Settings, Eye, Lock, RefreshCw } from 'lucide-react';
import metroImage from 'figma:asset/fe7683a620f6e3e45834efbe381f1cecaa423c0c.png';
// Using placeholder logo - replace with actual KMRL logo
const kmrlLogo = "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=64&h=64&fit=crop&crop=center";

interface LoginProps {
  onLogin: (role: string) => void;
}

interface Role {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  credentials: {
    username: string;
    password: string;
  };
}

const roles: Role[] = [
  {
    id: 'admin',
    title: 'Admin / OCC Supervisor',
    subtitle: 'Full Access – Control all modules',
    icon: Shield,
    color: 'text-green-700',
    bgColor: 'bg-green-50 border-green-200 hover:bg-green-100',
    credentials: {
      username: 'admin',
      password: 'tipsad1!@#'
    }
  },
  {
    id: 'depot',
    title: 'Depot Manager',
    subtitle: 'Restricted Access – Maintenance & Ops only',
    icon: Settings,
    color: 'text-amber-700',
    bgColor: 'bg-amber-50 border-amber-200 hover:bg-amber-100',
    credentials: {
      username: 'depot',
      password: 'tipsdep2!#%'
    }
  },
  {
    id: 'controller',
    title: 'Station Controller',
    subtitle: 'Read-Only – View KPIs & alerts',
    icon: Eye,
    color: 'text-blue-700',
    bgColor: 'bg-blue-50 border-blue-200 hover:bg-blue-100',
    credentials: {
      username: 'scontroller',
      password: 'tipssc3#%&'
    }
  }
];

export function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    setError('');

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check against all possible roles
    const validCredentials = roles.find(role => 
      username === role.credentials.username && password === role.credentials.password
    );

    if (validCredentials) {
      onLogin(validCredentials.id);
    } else {
      setError('Invalid username or password. Please try again.');
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex">
      {/* Left side - Metro Image */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-8">
        <div className="w-full max-w-lg">
          <img
            src={metroImage}
            alt="KMRL Metro Illustration"
            className="w-full h-auto object-contain"
          />
        </div>
      </div>

      {/* Right side - Login Content */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4">
        <div className="w-full max-w-md lg:max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-lg bg-white shadow-md flex items-center justify-center p-2">
              <img
                src={kmrlLogo}
                alt="KMRL Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">KMRL TIPS</h1>
              <p className="text-sm text-gray-600">Train Induction Planning & Scheduling</p>
            </div>
          </div>
          
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Welcome Back</h2>
          <p className="text-gray-600">Enter your credentials to access the system</p>
        </div>

        {/* Login Form */}
        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-blue-600">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <CardTitle className="text-lg">System Access</CardTitle>
                <p className="text-sm text-gray-600">Secure authentication portal</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="bg-white"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="bg-white"
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>

            {error && (
              <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md border border-red-200">
                {error}
              </div>
            )}

            <Button
              onClick={handleLogin}
              disabled={!username || !password || isLoading}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Logging in...
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4 mr-2" />
                  Login & Continue →
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Security Note */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500 flex items-center justify-center gap-1">
            <Lock className="w-4 h-4" />
            Role-based access ensures data security & accountability
          </p>
        </div>
        </div>
      </div>
    </div>
  );
}