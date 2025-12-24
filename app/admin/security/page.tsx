"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Shield,
  Lock,
  Key,
  Users,
  Activity,
  AlertTriangle,
  Settings,
  Eye,
  EyeOff,
  Clock,
  MapPin,
  Bell,
  FileText,
  Calendar,
  Search,
  ChevronDown,
  User,
  UserCheck,
  RotateCcw,
  LogOut,
  Ban,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  BarChart3,
  Globe,
  Filter,
  Plus,
  MoreHorizontal
} from "lucide-react";

// Mock data for security
const mockOverviewStats = [
  { id: 1, title: "Active Sessions", value: "1,243", change: "+2.5%", icon: Activity, color: "text-blue-500" },
  { id: 2, title: "Failed Logins (24h)", value: "18", change: "-12%", icon: AlertTriangle, color: "text-red-500" },
  { id: 3, title: "MFA Coverage", value: "84%", change: "+5.2%", icon: Lock, color: "text-green-500" },
  { id: 4, title: "API Keys", value: "24", change: "+3", icon: Key, color: "text-purple-500" },
  { id: 5, title: "Critical Alerts", value: "3", change: "0", icon: AlertCircle, color: "text-red-500" },
  { id: 6, title: "Open Incidents", value: "2", change: "-1", icon: AlertTriangle, color: "text-orange-500" },
];

const mockNavigation = [
  { id: "overview", name: "Overview", icon: Shield, count: 0 },
  { id: "auth", name: "Authentication", icon: Lock, count: 0 },
  { id: "access", name: "Access Management", icon: Users, count: 5 },
  { id: "secrets", name: "API Keys & Secrets", icon: Key, count: 0 },
  { id: "sessions", name: "Sessions", icon: Activity, count: 0 },
  { id: "audit", name: "Audit Logs", icon: FileText, count: 12 },
  { id: "alerts", name: "Alerts", icon: Bell, count: 3 },
  { id: "policies", name: "Policies", icon: Settings, count: 0 },
  { id: "incidents", name: "Incidents", icon: AlertTriangle, count: 2 },
  { id: "integrations", name: "Integrations", icon: Settings, count: 0 },
];

const mockRecentActivity = [
  { id: 1, user: "Admin User", action: "Created new API key", time: "2 minutes ago", severity: "info" },
  { id: 2, user: "Sarah Johnson", action: "Failed login attempt", time: "15 minutes ago", severity: "warning" },
  { id: 3, user: "System", action: "Scheduled security scan", time: "1 hour ago", severity: "info" },
  { id: 4, user: "Michael Chen", action: "Revoked user session", time: "2 hours ago", severity: "info" },
  { id: 5, user: "System", action: "Detected suspicious activity", time: "3 hours ago", severity: "critical" },
];

const mockUsers = [
  { id: 1, name: "Admin User", email: "admin@workconnect.app", role: "Admin", lastLogin: "2023-10-15T10:30:00Z", mfaEnabled: true, status: "active" },
  { id: 2, name: "Sarah Johnson", email: "sarah@workconnect.app", role: "Editor", lastLogin: "2023-10-15T09:15:00Z", mfaEnabled: true, status: "active" },
  { id: 3, name: "Michael Chen", email: "michael@workconnect.app", role: "Manager", lastLogin: "2023-10-14T16:45:00Z", mfaEnabled: false, status: "active" },
  { id: 4, name: "Emma Wilson", email: "emma@workconnect.app", role: "User", lastLogin: "2023-10-13T14:20:00Z", mfaEnabled: true, status: "active" },
  { id: 5, name: "David Kim", email: "david@workconnect.app", role: "User", lastLogin: "2023-10-10T11:30:00Z", mfaEnabled: false, status: "inactive" },
];

const mockApiKeys = [
  { id: 1, name: "Production API", owner: "Admin User", createdAt: "2023-09-15T10:30:00Z", lastUsed: "2023-10-15T09:15:00Z", scopes: ["read", "write"], status: "active" },
  { id: 2, name: "Analytics Service", owner: "Sarah Johnson", createdAt: "2023-10-01T14:20:00Z", lastUsed: "2023-10-15T08:45:00Z", scopes: ["read"], status: "active" },
  { id: 3, name: "Backup Service", owner: "Michael Chen", createdAt: "2023-08-20T11:30:00Z", lastUsed: "2023-10-14T16:30:00Z", scopes: ["read"], status: "active" },
  { id: 4, name: "Deprecated Service", owner: "Emma Wilson", createdAt: "2023-06-10T09:15:00Z", lastUsed: null, scopes: ["read"], status: "revoked" },
];

const mockActiveSessions = [
  { id: 1, user: "Admin User", ip: "192.168.1.100", userAgent: "Chrome 118.0.0.0", loginTime: "2023-10-15T08:30:00Z", lastActivity: "2023-10-15T10:25:00Z", location: "New York, US" },
  { id: 2, user: "Sarah Johnson", ip: "203.0.113.45", userAgent: "Firefox 118.0.0", loginTime: "2023-10-15T09:00:00Z", lastActivity: "2023-10-15T10:15:00Z", location: "London, UK" },
  { id: 3, user: "Michael Chen", ip: "198.51.100.22", userAgent: "Safari 16.6", loginTime: "2023-10-15T08:45:00Z", lastActivity: "2023-10-15T09:55:00Z", location: "Tokyo, JP" },
  { id: 4, user: "Emma Wilson", ip: "203.0.113.15", userAgent: "Edge 118.0.0", loginTime: "2023-10-15T07:30:00Z", lastActivity: "2023-10-15T09:45:00Z", location: "Sydney, AU" },
];

const mockAlerts = [
  { id: 1, title: "Unusual login activity", description: "Multiple failed login attempts from new IP", severity: "high", time: "5 minutes ago", status: "open" },
  { id: 2, title: "API key not used in 90 days", description: "API key 'Backup Service' has not been used recently", severity: "medium", time: "2 hours ago", status: "open" },
  { id: 3, title: "MFA not enabled", description: "User 'Michael Chen' does not have MFA enabled", severity: "medium", time: "1 day ago", status: "open" },
];

const SecurityPage = () => {
  const [activeNav, setActiveNav] = useState("overview");
  const [selectedItem, setSelectedItem] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"details" | "timeline" | "actions">("details");
  const [showApiKey, setShowApiKey] = useState<number | null>(null);

  const getActiveItems = () => {
    switch(activeNav) {
      case "access":
        return mockUsers;
      case "secrets":
        return mockApiKeys;
      case "sessions":
        return mockActiveSessions;
      case "alerts":
        return mockAlerts;
      default:
        return [];
    }
  };

  const activeItems = getActiveItems();

  return (
    <div className="p-6">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Security</h1>
        <p className="text-muted-foreground">Manage access, authentication, and security settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column - Navigation & Controls */}
        <div className="lg:col-span-3">
          <Card className="border-border/50 bg-card/70 mb-6">
            <CardHeader>
              <CardTitle className="text-base">Security Navigation</CardTitle>
              <CardDescription className="text-xs">Manage security settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {mockNavigation.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <div 
                      key={item.id}
                      className={`flex items-center justify-between gap-2.5 p-2.5 rounded-md cursor-pointer text-sm ${
                        activeNav === item.id 
                          ? "bg-primary/10 border border-primary" 
                          : "hover:bg-muted/50"
                      }`}
                      onClick={() => setActiveNav(item.id)}
                    >
                      <div className="flex items-center gap-2">
                        <IconComponent className="h-4 w-4" />
                        <span>{item.name}</span>
                      </div>
                      {item.count > 0 && (
                        <Badge variant="outline" className="text-xs">
                          {item.count}
                        </Badge>
                      )}
                    </div>
                  );
                })}
              </div>
              
              <div className="mt-6 space-y-2">
                <Button 
                  variant="outline"
                  className="w-full gap-2 text-sm h-9"
                  onClick={() => alert('Force logout all sessions')}
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Force Logout All Sessions
                </Button>
                <Button 
                  variant="outline"
                  className="w-full gap-2 text-sm h-9"
                  onClick={() => alert('Start access review')}
                >
                  <UserCheck className="h-3.5 w-3.5" />
                  Start Access Review
                </Button>
                <Button 
                  variant="outline"
                  className="w-full gap-2 text-sm h-9"
                  onClick={() => alert('Create API key')}
                >
                  <Key className="h-3.5 w-3.5" />
                  Create API Key
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Middle Column - Main Content */}
        <div className="lg:col-span-5">
          {activeNav === "overview" ? (
            <Card className="border-border/30 bg-background h-full flex flex-col">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <div>
                  <CardTitle className="text-xl">Security Overview</CardTitle>
                  <CardDescription className="text-sm">
                    High-level security metrics and recent activity
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  {mockOverviewStats.map((stat) => {
                    const IconComponent = stat.icon;
                    return (
                      <Card 
                        key={stat.id} 
                        className="border-border/70 bg-card/70 group hover:shadow-md transition-shadow"
                      >
                        <CardHeader className="pb-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <CardTitle className="text-sm font-medium text-muted-foreground">
                                {stat.title}
                              </CardTitle>
                              <div className="flex items-baseline mt-1">
                                <span className="text-2xl font-bold text-foreground">
                                  {stat.value}
                                </span>
                              </div>
                            </div>
                            <div className="p-2 rounded-lg bg-primary/10">
                              <IconComponent className={`h-5 w-5 ${stat.color.replace('text-', '')}`} />
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center justify-between">
                            <div className={`flex items-center gap-1 text-sm ${
                              stat.change.startsWith('+') ? "text-red-500" : "text-green-500"
                            }`}>
                              <span>{stat.change}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>

                {/* Recent Activity */}
                <Card className="border-border/70 bg-card/70">
                  <CardHeader>
                    <CardTitle className="text-lg">Recent Activity</CardTitle>
                    <CardDescription>Latest security events</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockRecentActivity.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-3 p-3 border border-border rounded-lg">
                          <div className={`p-1 rounded-full ${
                            activity.severity === 'critical' ? 'bg-destructive/20' :
                            activity.severity === 'warning' ? 'bg-yellow-500/20' :
                            'bg-blue-500/20'
                          }`}>
                            {activity.severity === 'critical' ? (
                              <AlertCircle className="h-4 w-4 text-destructive" />
                            ) : activity.severity === 'warning' ? (
                              <AlertTriangle className="h-4 w-4 text-yellow-500" />
                            ) : (
                              <Activity className="h-4 w-4 text-blue-500" />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">{activity.user} {activity.action}</p>
                            <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-border/30 bg-background h-full flex flex-col">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <div>
                  <CardTitle className="text-xl">
                    {activeNav === "access" && "Access Management"}
                    {activeNav === "secrets" && "API Keys & Secrets"}
                    {activeNav === "sessions" && "Active Sessions"}
                    {activeNav === "alerts" && "Security Alerts"}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {activeNav === "access" && "Manage user access and roles"}
                    {activeNav === "secrets" && "Manage API keys and secrets"}
                    {activeNav === "sessions" && "Active user sessions"}
                    {activeNav === "alerts" && "Security alerts and incidents"}
                  </CardDescription>
                </div>
                <Button 
                  size="sm" 
                  className="h-9"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  {activeNav === "secrets" ? "New API Key" : 
                   activeNav === "alerts" ? "New Alert" : 
                   "New Item"}
                </Button>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                {/* Top Controls */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder={`Search ${activeNav === "access" ? "users" : activeNav === "secrets" ? "API keys" : activeNav === "sessions" ? "sessions" : "alerts"}...`}
                      className="w-full pl-10 pr-4 py-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Filter className="h-4 w-4" />
                    <span>Filter</span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <span>Sort</span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </div>
                
                {/* Items List */}
                <div className="flex-1 overflow-y-auto mb-4 space-y-4">
                  {activeItems.length === 0 ? (
                    <Card className="border-border/70 bg-card/70">
                      <CardContent className="p-12 text-center">
                        <div className="mx-auto h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                          <Shield className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <h3 className="mt-4 text-lg font-medium">No {activeNav === "access" ? "users" : activeNav === "secrets" ? "API keys" : activeNav === "sessions" ? "sessions" : "alerts"} found</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {activeNav === "access" ? "Add users to manage access" : 
                           activeNav === "secrets" ? "Create API keys for services" : 
                           activeNav === "sessions" ? "No active sessions" : 
                           "No security alerts at this time"}
                        </p>
                        <div className="mt-6">
                          <Button size="sm" className="gap-2">
                            <Plus className="h-4 w-4" />
                            {activeNav === "secrets" ? "New API Key" : 
                             activeNav === "alerts" ? "New Alert" : 
                             "New Item"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ) : (
                    <div className="space-y-4">
                      {activeItems.map((item) => (
                        <div 
                          key={item.id} 
                          className={`p-6 rounded-xl border-border shadow-sm group ${
                            selectedItem === item.id 
                              ? "bg-primary/5 border-primary shadow-md" 
                              : "bg-background border border-border"
                          }`}
                          onClick={() => setSelectedItem(item.id)}
                        >
                          <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 pt-1">
                              <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                                {activeNav === "access" && <User className="h-5 w-5 text-muted-foreground" />}
                                {activeNav === "secrets" && <Key className="h-5 w-5 text-muted-foreground" />}
                                {activeNav === "sessions" && <Activity className="h-5 w-5 text-muted-foreground" />}
                                {activeNav === "alerts" && <AlertTriangle className="h-5 w-5 text-muted-foreground" />}
                              </div>
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="font-semibold text-foreground text-sm">
                                      {activeNav === "access" && (item as typeof mockUsers[0]).name}
                                      {activeNav === "secrets" && (item as typeof mockApiKeys[0]).name}
                                      {activeNav === "sessions" && (item as typeof mockActiveSessions[0]).user}
                                      {activeNav === "alerts" && (item as typeof mockAlerts[0]).title}
                                    </span>
                                    {activeNav === "access" && (
                                      <Badge variant="outline" className="text-xs">
                                        {(item as typeof mockUsers[0]).role}
                                      </Badge>
                                    )}
                                    {activeNav === "secrets" && (
                                      <Badge variant="outline" className="text-xs">
                                        {(item as typeof mockApiKeys[0]).status}
                                      </Badge>
                                    )}
                                    {activeNav === "alerts" && (
                                      <Badge 
                                        variant="outline" 
                                        className={`text-xs ${
                                          (item as typeof mockAlerts[0]).severity === 'high' ? 'text-destructive border-destructive' :
                                          (item as typeof mockAlerts[0]).severity === 'medium' ? 'text-yellow-500 border-yellow-500' :
                                          'text-blue-500 border-blue-500'
                                        }`}
                                      >
                                        {(item as typeof mockAlerts[0]).severity}
                                      </Badge>
                                    )}
                                  </div>
                                  <p className="text-xs text-muted-foreground mt-1">
                                    {activeNav === "access" && (item as typeof mockUsers[0]).email}
                                    {activeNav === "secrets" && `Owner: ${(item as typeof mockApiKeys[0]).owner}`}
                                    {activeNav === "sessions" && (item as typeof mockActiveSessions[0]).ip}
                                    {activeNav === "alerts" && (item as typeof mockAlerts[0]).description}
                                  </p>
                                </div>
                                
                                <div className="flex-shrink-0 flex items-center gap-1">
                                  {activeNav === "access" && (
                                    <Badge 
                                      variant={(item as typeof mockUsers[0]).mfaEnabled ? 'default' : 'destructive'}
                                      className={`text-xs ${
                                        (item as typeof mockUsers[0]).mfaEnabled ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'
                                      }`}
                                    >
                                      {(item as typeof mockUsers[0]).mfaEnabled ? 'MFA On' : 'MFA Off'}
                                    </Badge>
                                  )}
                                  {activeNav === "secrets" && (
                                    <Badge 
                                      variant={(item as typeof mockApiKeys[0]).status === 'active' ? 'default' : 'secondary'}
                                      className={`text-xs ${
                                        (item as typeof mockApiKeys[0]).status === 'active' ? 'bg-green-500/20 text-green-500' : 'bg-gray-500/20 text-gray-500'
                                      }`}
                                    >
                                      {(item as typeof mockApiKeys[0]).status}
                                    </Badge>
                                  )}
                                </div>
                              </div>
                              
                              <div className="mt-3 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  {activeNav === "access" && (
                                    <>
                                      <div className="flex items-center gap-1 text-xs">
                                        <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                                        <span className="text-muted-foreground">
                                          Last login: {new Date((item as typeof mockUsers[0]).lastLogin).toLocaleDateString()}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-1 text-xs">
                                        <User className="h-3.5 w-3.5 text-muted-foreground" />
                                        <span className="text-muted-foreground">
                                          Status: {(item as typeof mockUsers[0]).status}
                                        </span>
                                      </div>
                                    </>
                                  )}
                                  {activeNav === "secrets" && (
                                    <>
                                      <div className="flex items-center gap-1 text-xs">
                                        <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                                        <span className="text-muted-foreground">
                                          Created: {new Date((item as typeof mockApiKeys[0]).createdAt).toLocaleDateString()}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-1 text-xs">
                                        <Activity className="h-3.5 w-3.5 text-muted-foreground" />
                                        <span className="text-muted-foreground">
                                          Last used: {(item as typeof mockApiKeys[0]).lastUsed ? new Date((item as typeof mockApiKeys[0]).lastUsed).toLocaleDateString() : 'Never'}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-1 text-xs">
                                        <Shield className="h-3.5 w-3.5 text-muted-foreground" />
                                        <span className="text-muted-foreground">
                                          Scopes: {(item as typeof mockApiKeys[0]).scopes.join(', ')}
                                        </span>
                                      </div>
                                    </>
                                  )}
                                  {activeNav === "sessions" && (
                                    <>
                                      <div className="flex items-center gap-1 text-xs">
                                        <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                                        <span className="text-muted-foreground">
                                          {item.location}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-1 text-xs">
                                        <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                                        <span className="text-muted-foreground">
                                          Login: {new Date((item as typeof mockActiveSessions[0]).loginTime).toLocaleTimeString()}
                                        </span>
                                      </div>
                                    </>
                                  )}
                                  {activeNav === "alerts" && (
                                    <>
                                      <div className="flex items-center gap-1 text-xs">
                                        <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                                        <span className="text-muted-foreground">
                                          {item.time}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-1 text-xs">
                                        <AlertTriangle className="h-3.5 w-3.5 text-muted-foreground" />
                                        <span className="text-muted-foreground">
                                          Status: {(item as typeof mockAlerts[0]).status}
                                        </span>
                                      </div>
                                    </>
                                  )}
                                </div>
                                
                                {/* Actions that appear on hover */}
                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      if (activeNav === "secrets" && item.id) {
                                        setShowApiKey(showApiKey === item.id ? null : item.id);
                                      } else {
                                        alert('View details');
                                      }
                                    }}
                                  >
                                    {activeNav === "secrets" && showApiKey === item.id ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                                  </Button>
                                  {activeNav === "secrets" && (item as typeof mockApiKeys[0]).lastUsed === null && (
                                    <Button 
                                      variant="ghost" 
                                      size="sm" 
                                      className="h-7 w-7 p-0 text-destructive hover:text-destructive"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        alert('Revoke unused API key');
                                      }}
                                      title="This API key has never been used - consider revoking it"
                                    >
                                      <Ban className="h-3.5 w-3.5" />
                                    </Button>
                                  )}
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      alert('Edit item');
                                    }}
                                  >
                                    <MoreHorizontal className="h-3.5 w-3.5" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column - Detail Panel */}
        <div className="lg:col-span-4">
          {selectedItem ? (
            <Card className="border-border/30 bg-background h-full flex flex-col">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="text-xl">
                  {activeNav === "access" && "User Details"}
                  {activeNav === "secrets" && "API Key Details"}
                  {activeNav === "sessions" && "Session Details"}
                  {activeNav === "alerts" && "Alert Details"}
                </CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    {activeNav === "access" ? "Revoke Access" : 
                     activeNav === "secrets" ? "Rotate Key" : 
                     activeNav === "sessions" ? "Revoke" : 
                     "Acknowledge"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                {/* Tab Navigation */}
                <div className="flex space-x-1 bg-muted rounded-md p-1 mb-4">
                  <button 
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      activeTab === "details" 
                        ? "bg-background text-foreground shadow-sm" 
                        : "text-muted-foreground hover:bg-muted/80"
                    }`}
                    onClick={() => setActiveTab("details")}
                  >
                    Details
                  </button>
                  <button 
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      activeTab === "timeline" 
                        ? "bg-background text-foreground shadow-sm" 
                        : "text-muted-foreground hover:bg-muted/80"
                    }`}
                    onClick={() => setActiveTab("timeline")}
                  >
                    Timeline
                  </button>
                  <button 
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      activeTab === "actions" 
                        ? "bg-background text-foreground shadow-sm" 
                        : "text-muted-foreground hover:bg-muted/80"
                    }`}
                    onClick={() => setActiveTab("actions")}
                  >
                    Actions
                  </button>
                </div>
                
                {/* Tab Content */}
                <div className="flex-1 overflow-y-auto">
                  {activeTab === "details" && (
                    <div className="space-y-4">
                      {activeNav === "access" && (
                        <>
                          <div className="flex items-center gap-4">
                            <Avatar className="h-16 w-16">
                              <AvatarImage src="/admin-user-avatar.png" alt="User" />
                              <AvatarFallback>U1</AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="text-lg font-semibold">
                                {mockUsers.find(u => u.id === selectedItem)?.name}
                              </h3>
                              <p className="text-muted-foreground">
                                {mockUsers.find(u => u.id === selectedItem)?.email}
                              </p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-muted-foreground">Role</p>
                              <p className="font-medium">
                                {mockUsers.find(u => u.id === selectedItem)?.role}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Status</p>
                              <p className="font-medium">
                                {mockUsers.find(u => u.id === selectedItem)?.status}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">MFA Enabled</p>
                              <p className="font-medium">
                                {mockUsers.find(u => u.id === selectedItem)?.mfaEnabled ? 'Yes' : 'No'}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Last Login</p>
                              <p className="font-medium">
                                {mockUsers.find(u => u.id === selectedItem)?.lastLogin ? 
                                  new Date(mockUsers.find(u => u.id === selectedItem)!.lastLogin).toLocaleString() : 
                                  'Never'}
                              </p>
                            </div>
                          </div>
                        </>
                      )}
                      
                      {activeNav === "secrets" && (
                        <>
                          <div>
                            <p className="text-sm text-muted-foreground">API Key Name</p>
                            <p className="font-medium">
                              {mockApiKeys.find(k => k.id === selectedItem)?.name}
                            </p>
                          </div>
                          
                          <div>
                            <p className="text-sm text-muted-foreground">Owner</p>
                            <p className="font-medium">
                              {mockApiKeys.find(k => k.id === selectedItem)?.owner}
                            </p>
                          </div>
                          
                          <div>
                            <p className="text-sm text-muted-foreground">Scopes</p>
                            <div className="flex gap-2 mt-1">
                              {mockApiKeys.find(k => k.id === selectedItem)?.scopes.map((scope, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {scope}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          
                          <div>
                            <p className="text-sm text-muted-foreground">Status</p>
                            <p className="font-medium">
                              {mockApiKeys.find(k => k.id === selectedItem)?.status}
                            </p>
                          </div>
                          
                          <div>
                            <p className="text-sm text-muted-foreground">Created</p>
                            <p className="font-medium">
                              {mockApiKeys.find(k => k.id === selectedItem)?.createdAt ? 
                                new Date(mockApiKeys.find(k => k.id === selectedItem)!.createdAt).toLocaleString() : 
                                'N/A'}
                            </p>
                          </div>
                          
                          {showApiKey === selectedItem && (
                            <div className="p-4 bg-muted rounded-lg">
                              <p className="text-sm text-muted-foreground mb-2">API Key Value</p>
                              <div className="flex items-center gap-2">
                                <p className="font-mono text-sm flex-1 break-all">
                                  {`sk-${Math.random().toString(36).substring(2, 15)}-${Math.random().toString(36).substring(2, 15)}`}
                                </p>
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => {
                                    // In a real app, this would securely copy to clipboard
                                    alert('API key copied to clipboard');
                                  }}
                                >
                                  Copy
                                </Button>
                              </div>
                              <p className="text-xs text-muted-foreground mt-2">
                                This key will only be shown once. Please copy it now.
                              </p>
                            </div>
                          )}
                        </>
                      )}
                      
                      {activeNav === "sessions" && (
                        <>
                          <div>
                            <p className="text-sm text-muted-foreground">User</p>
                            <p className="font-medium">
                              {mockActiveSessions.find(s => s.id === selectedItem)?.user}
                            </p>
                          </div>
                          
                          <div>
                            <p className="text-sm text-muted-foreground">IP Address</p>
                            <p className="font-medium">
                              {mockActiveSessions.find(s => s.id === selectedItem)?.ip}
                            </p>
                          </div>
                          
                          <div>
                            <p className="text-sm text-muted-foreground">User Agent</p>
                            <p className="font-medium">
                              {mockActiveSessions.find(s => s.id === selectedItem)?.userAgent}
                            </p>
                          </div>
                          
                          <div>
                            <p className="text-sm text-muted-foreground">Location</p>
                            <p className="font-medium">
                              {mockActiveSessions.find(s => s.id === selectedItem)?.location}
                            </p>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-muted-foreground">Login Time</p>
                              <p className="font-medium">
                                {mockActiveSessions.find(s => s.id === selectedItem)?.loginTime ? 
                                  new Date(mockActiveSessions.find(s => s.id === selectedItem)!.loginTime).toLocaleString() : 
                                  'N/A'}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Last Activity</p>
                              <p className="font-medium">
                                {mockActiveSessions.find(s => s.id === selectedItem)?.lastActivity ? 
                                  new Date(mockActiveSessions.find(s => s.id === selectedItem)!.lastActivity).toLocaleString() : 
                                  'N/A'}
                              </p>
                            </div>
                          </div>
                        </>
                      )}
                      
                      {activeNav === "alerts" && (
                        <>
                          <div>
                            <p className="text-sm text-muted-foreground">Alert Title</p>
                            <p className="font-medium">
                              {mockAlerts.find(a => a.id === selectedItem)?.title}
                            </p>
                          </div>
                          
                          <div>
                            <p className="text-sm text-muted-foreground">Description</p>
                            <p className="font-medium">
                              {mockAlerts.find(a => a.id === selectedItem)?.description}
                            </p>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-muted-foreground">Severity</p>
                              <p className="font-medium">
                                {mockAlerts.find(a => a.id === selectedItem)?.severity}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Status</p>
                              <p className="font-medium">
                                {mockAlerts.find(a => a.id === selectedItem)?.status}
                              </p>
                            </div>
                          </div>
                          
                          <div>
                            <p className="text-sm text-muted-foreground">Time</p>
                            <p className="font-medium">
                              {mockAlerts.find(a => a.id === selectedItem)?.time}
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                  
                  {activeTab === "timeline" && (
                    <div className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-start gap-3 p-3 bg-muted/20 rounded-lg">
                          <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                            <Shield className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">
                              {activeNav === "access" && "User created"}
                              {activeNav === "secrets" && "API key created"}
                              {activeNav === "sessions" && "Session started"}
                              {activeNav === "alerts" && "Alert triggered"}
                            </p>
                            <p className="text-xs text-muted-foreground">2 days ago</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-3 p-3 bg-muted/20 rounded-lg">
                          <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                            <Activity className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">
                              {activeNav === "access" && "Role updated"}
                              {activeNav === "secrets" && "API key used"}
                              {activeNav === "sessions" && "Activity recorded"}
                              {activeNav === "alerts" && "Alert acknowledged"}
                            </p>
                            <p className="text-xs text-muted-foreground">1 day ago</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-3 p-3 bg-muted/20 rounded-lg">
                          <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                            <UserCheck className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">
                              {activeNav === "access" && "Access review completed"}
                              {activeNav === "secrets" && "API key rotated"}
                              {activeNav === "sessions" && "Session ended"}
                              {activeNav === "alerts" && "Incident created"}
                            </p>
                            <p className="text-xs text-muted-foreground">Today</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {activeTab === "actions" && (
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2">Available Actions</h4>
                        <div className="space-y-2">
                          <Button 
                            variant="outline" 
                            className="w-full justify-start"
                            onClick={() => alert('Action executed')}
                          >
                            {activeNav === "access" ? "Revoke User Access" : 
                             activeNav === "secrets" ? "Revoke API Key" : 
                             activeNav === "sessions" ? "Revoke Session" : 
                             "Acknowledge Alert"}
                          </Button>
                          
                          {activeNav === "access" && (
                            <Button 
                              variant="outline" 
                              className="w-full justify-start"
                              onClick={() => alert('Action executed')}
                            >
                              Force Password Reset
                            </Button>
                          )}
                          
                          {activeNav === "secrets" && (
                            <Button 
                              variant="outline" 
                              className="w-full justify-start"
                              onClick={() => alert('Action executed')}
                            >
                              Rotate API Key
                            </Button>
                          )}
                          
                          {activeNav === "access" && (
                            <Button 
                              variant="outline" 
                              className="w-full justify-start"
                              onClick={() => alert('Action executed')}
                            >
                              Enable MFA
                            </Button>
                          )}
                          
                          <Button 
                            variant="outline" 
                            className="w-full justify-start"
                            onClick={() => alert('Action executed')}
                          >
                            Export Audit Trail
                          </Button>
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t border-border">
                        <h4 className="font-medium mb-2">Danger Zone</h4>
                        <div className="space-y-2">
                          <Button 
                            variant="destructive" 
                            className="w-full justify-start"
                            onClick={() => alert('Action executed with confirmation')}
                          >
                            {activeNav === "access" ? "Delete User" : 
                             activeNav === "secrets" ? "Delete API Key" : 
                             activeNav === "sessions" ? "Terminate All Sessions" : 
                             "Close Alert"}
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-border/30 bg-background h-full flex flex-col items-center justify-center">
              <CardContent className="flex flex-col items-center justify-center text-center p-12">
                <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
                  <Shield className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium mb-2">No Item Selected</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Select an item from the list to view details
                </p>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create New
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default SecurityPage;