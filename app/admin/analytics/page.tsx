"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3,
  Calendar,
  Users,
  MessageSquare,
  CheckSquare,
  Download,
  Filter,
  Plus,
  Search,
  ChevronDown,
  TrendingUp,
  UserPlus,
  Clock,
  DollarSign,
  Activity,
  AlertTriangle,
  MapPin,
  Eye,
  Bell,
  FileText,
  Settings
} from "lucide-react";

// Mock data for analytics
const mockKPIs = [
  {
    id: 1,
    title: "Active Users",
    value: "1,243",
    change: "+12.5%",
    changeType: "positive",
    description: "Last 30 days",
    icon: Users
  },
  {
    id: 2,
    title: "New Sign-ups",
    value: "84",
    change: "+5.3%",
    changeType: "positive",
    description: "Last 30 days",
    icon: UserPlus
  },
  {
    id: 3,
    title: "Tasks Completed",
    value: "1,892",
    change: "-2.1%",
    changeType: "negative",
    description: "Last 30 days",
    icon: CheckSquare
  },
  {
    id: 4,
    title: "Messages Sent",
    value: "12,456",
    change: "+8.7%",
    changeType: "positive",
    description: "Last 30 days",
    icon: MessageSquare
  },
  {
    id: 5,
    title: "Conversion Rate",
    value: "4.8%",
    change: "+0.3%",
    changeType: "positive",
    description: "Last 30 days",
    icon: TrendingUp
  },
  {
    id: 6,
    title: "Avg. Resolution Time",
    value: "2.4h",
    change: "-0.5h",
    changeType: "positive",
    description: "Last 30 days",
    icon: Clock
  }
];

const mockTimeSeriesData = [
  { date: "2023-10-01", value: 1200 },
  { date: "2023-10-02", value: 1350 },
  { date: "2023-10-03", value: 1100 },
  { date: "2023-10-04", value: 1450 },
  { date: "2023-10-05", value: 1600 },
  { date: "2023-10-06", value: 1750 },
  { date: "2023-10-07", value: 1800 },
  { date: "2023-10-08", value: 1650 },
  { date: "2023-10-09", value: 1850 },
  { date: "2023-10-10", value: 2000 },
  { date: "2023-10-11", value: 1950 },
  { date: "2023-10-12", value: 2100 },
  { date: "2023-10-13", value: 2250 },
  { date: "2023-10-14", value: 2400 },
  { date: "2023-10-15", value: 2300 },
];

const mockTeamData = [
  { name: "Marketing", value: 1250, change: "+5.2%" },
  { name: "Development", value: 2450, change: "+12.1%" },
  { name: "Design", value: 850, change: "+3.4%" },
  { name: "Sales", value: 1850, change: "+8.7%" },
  { name: "Support", value: 650, change: "-1.2%" },
];

const mockAlerts = [
  { id: 1, message: "Unusual spike in user registrations", severity: "high", time: "2 hours ago" },
  { id: 2, message: "Task completion rate below threshold", severity: "medium", time: "5 hours ago" },
  { id: 3, message: "Message volume decreased significantly", severity: "low", time: "1 day ago" },
];

const timeRanges = [
  { id: "today", label: "Today" },
  { id: "7d", label: "7 days" },
  { id: "30d", label: "30 days" },
  { id: "90d", label: "90 days" },
  { id: "custom", label: "Custom" },
];

const teams = [
  { id: 1, name: "All Teams" },
  { id: 2, name: "Marketing Team" },
  { id: 3, name: "Development Team" },
  { id: 4, name: "Design Team" },
  { id: 5, name: "Sales Team" },
];

const AnalyticsPage = () => {
  const [timeRange, setTimeRange] = useState("30d");
  const [compareMode, setCompareMode] = useState(false);
  const [selectedTeams, setSelectedTeams] = useState<number[]>([1]);
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshInterval, setRefreshInterval] = useState<string | null>(null);

  const toggleTeam = (teamId: number) => {
    if (selectedTeams.includes(teamId)) {
      setSelectedTeams(selectedTeams.filter(id => id !== teamId));
    } else {
      setSelectedTeams([...selectedTeams, teamId]);
    }
  };

  return (
    <div className="p-6">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground">Track and analyze team performance metrics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Controls Panel */}
        <div className="lg:col-span-1">
          <Card className="border-border/50 bg-card/70 mb-6">
            <CardHeader>
              <CardTitle className="text-base">Time Range</CardTitle>
              <CardDescription className="text-xs">Select date range for analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                {timeRanges.map((range) => (
                  <Button
                    key={range.id}
                    variant={timeRange === range.id ? "default" : "outline"}
                    size="sm"
                    className="text-xs"
                    onClick={() => setTimeRange(range.id)}
                  >
                    {range.label}
                  </Button>
                ))}
              </div>
              
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Compare to previous period</span>
                  <button 
                    className={`relative inline-flex h-5 w-9 items-center rounded-full ${
                      compareMode ? 'bg-primary' : 'bg-input'
                    }`}
                    onClick={() => setCompareMode(!compareMode)}
                  >
                    <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition ${
                      compareMode ? 'translate-x-5' : 'translate-x-1'
                    }`} />
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/70 mb-6">
            <CardHeader>
              <CardTitle className="text-base">Teams</CardTitle>
              <CardDescription className="text-xs">Filter by team</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {teams.map((team) => (
                  <div 
                    key={team.id}
                    className={`flex items-center justify-between p-2 rounded-md cursor-pointer text-sm ${
                      selectedTeams.includes(team.id) 
                        ? "bg-primary/10 border border-primary" 
                        : "hover:bg-muted/50"
                    }`}
                    onClick={() => toggleTeam(team.id)}
                  >
                    <span>{team.name}</span>
                    {selectedTeams.includes(team.id) && (
                      <span className="h-2 w-2 rounded-full bg-primary" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/70 mb-6">
            <CardHeader>
              <CardTitle className="text-base">Saved Reports</CardTitle>
              <CardDescription className="text-xs">Previously saved reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded-md hover:bg-muted/50 cursor-pointer text-sm">
                  <span>Monthly Performance</span>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="flex items-center justify-between p-2 rounded-md hover:bg-muted/50 cursor-pointer text-sm">
                  <span>Weekly Summary</span>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="flex items-center justify-between p-2 rounded-md hover:bg-muted/50 cursor-pointer text-sm">
                  <span>Team Comparison</span>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>
              
              <div className="mt-4">
                <Button 
                  variant="outline"
                  className="w-full gap-2 text-sm h-9"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Save Report
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/70">
            <CardHeader>
              <CardTitle className="text-base">Export</CardTitle>
              <CardDescription className="text-xs">Export data in different formats</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" className="text-xs">
                  CSV
                </Button>
                <Button variant="outline" size="sm" className="text-xs">
                  PDF
                </Button>
                <Button variant="outline" size="sm" className="text-xs">
                  PNG
                </Button>
                <Button variant="outline" size="sm" className="text-xs">
                  Scheduled
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Dashboard Canvas */}
        <div className="lg:col-span-3">
          {/* Top Controls */}
          <div className="flex items-center gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search metrics, dimensions..."
                className="w-full pl-10 pr-4 py-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <Button variant="outline" size="sm" className="gap-2">
              <Bell className="h-4 w-4" />
              Alerts
            </Button>
            
            <Button variant="outline" size="sm" className="gap-2">
              <Settings className="h-4 w-4" />
              Settings
            </Button>
            
            <div className="flex items-center gap-2">
              <Button 
                variant={refreshInterval === "1m" ? "default" : "outline"} 
                size="sm" 
                className="text-xs"
                onClick={() => setRefreshInterval(refreshInterval === "1m" ? null : "1m")}
              >
                1m
              </Button>
              <Button 
                variant={refreshInterval === "5m" ? "default" : "outline"} 
                size="sm" 
                className="text-xs"
                onClick={() => setRefreshInterval(refreshInterval === "5m" ? null : "5m")}
              >
                5m
              </Button>
              <Button 
                variant={refreshInterval === "30m" ? "default" : "outline"} 
                size="sm" 
                className="text-xs"
                onClick={() => setRefreshInterval(refreshInterval === "30m" ? null : "30m")}
              >
                30m
              </Button>
            </div>
          </div>

          {/* KPI Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {mockKPIs.map((kpi) => {
              const IconComponent = kpi.icon;
              return (
                <Card 
                  key={kpi.id} 
                  className="border-border/70 bg-card/70 group hover:shadow-md transition-shadow"
                >
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                          {kpi.title}
                        </CardTitle>
                        <div className="flex items-baseline mt-1">
                          <span className="text-2xl font-bold text-foreground">
                            {kpi.value}
                          </span>
                        </div>
                      </div>
                      <div className="p-2 rounded-lg bg-primary/10">
                        <IconComponent className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className={`flex items-center gap-1 text-sm ${
                        kpi.changeType === "positive" ? "text-green-500" : "text-red-500"
                      }`}>
                        {kpi.changeType === "positive" ? (
                          <TrendingUp className="h-4 w-4" />
                        ) : (
                          <TrendingUp className="h-4 w-4 rotate-180" />
                        )}
                        <span>{kpi.change}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {kpi.description}
                      </span>
                    </div>
                    
                    {/* Mini chart placeholder */}
                    <div className="mt-3 h-6 w-full bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary w-3/4"></div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Time Series Chart */}
            <Card className="border-border/70 bg-card/70">
              <CardHeader>
                <CardTitle className="text-lg">Active Users Over Time</CardTitle>
                <CardDescription>Last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-muted rounded-lg p-4">
                  <svg viewBox="0 0 400 200" className="w-full h-full">
                    {/* Grid lines */}
                    <line x1="40" y1="20" x2="380" y2="20" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
                    <line x1="40" y1="60" x2="380" y2="60" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
                    <line x1="40" y1="100" x2="380" y2="100" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
                    <line x1="40" y1="140" x2="380" y2="140" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
                    <line x1="40" y1="180" x2="380" y2="180" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
                    
                    {/* Chart line */}
                    <polyline
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeOpacity="0.7"
                      points="40,150 80,120 120,140 160,100 200,80 240,90 280,70 320,90 360,60"
                    />
                    
                    {/* Data points */}
                    <circle cx="40" cy="150" r="3" fill="currentColor" fillOpacity="0.7" />
                    <circle cx="80" cy="120" r="3" fill="currentColor" fillOpacity="0.7" />
                    <circle cx="120" cy="140" r="3" fill="currentColor" fillOpacity="0.7" />
                    <circle cx="160" cy="100" r="3" fill="currentColor" fillOpacity="0.7" />
                    <circle cx="200" cy="80" r="3" fill="currentColor" fillOpacity="0.7" />
                    <circle cx="240" cy="90" r="3" fill="currentColor" fillOpacity="0.7" />
                    <circle cx="280" cy="70" r="3" fill="currentColor" fillOpacity="0.7" />
                    <circle cx="320" cy="90" r="3" fill="currentColor" fillOpacity="0.7" />
                    <circle cx="360" cy="60" r="3" fill="currentColor" fillOpacity="0.7" />
                    
                    {/* X-axis labels */}
                    <text x="40" y="195" fontSize="10" textAnchor="middle" fill="currentColor" fillOpacity="0.6">Oct 1</text>
                    <text x="120" y="195" fontSize="10" textAnchor="middle" fill="currentColor" fillOpacity="0.6">Oct 5</text>
                    <text x="200" y="195" fontSize="10" textAnchor="middle" fill="currentColor" fillOpacity="0.6">Oct 10</text>
                    <text x="280" y="195" fontSize="10" textAnchor="middle" fill="currentColor" fillOpacity="0.6">Oct 15</text>
                    <text x="360" y="195" fontSize="10" textAnchor="middle" fill="currentColor" fillOpacity="0.6">Oct 20</text>
                    
                    {/* Y-axis labels */}
                    <text x="30" y="25" fontSize="10" textAnchor="end" fill="currentColor" fillOpacity="0.6">1600</text>
                    <text x="30" y="65" fontSize="10" textAnchor="end" fill="currentColor" fillOpacity="0.6">1400</text>
                    <text x="30" y="105" fontSize="10" textAnchor="end" fill="currentColor" fillOpacity="0.6">1200</text>
                    <text x="30" y="145" fontSize="10" textAnchor="end" fill="currentColor" fillOpacity="0.6">1000</text>
                    <text x="30" y="185" fontSize="10" textAnchor="end" fill="currentColor" fillOpacity="0.6">800</text>
                  </svg>
                </div>
              </CardContent>
            </Card>

            {/* Team Comparison Chart */}
            <Card className="border-border/70 bg-card/70">
              <CardHeader>
                <CardTitle className="text-lg">Team Performance</CardTitle>
                <CardDescription>By tasks completed</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-muted rounded-lg p-4">
                  <svg viewBox="0 0 400 200" className="w-full h-full">
                    {/* Y-axis labels */}
                    <text x="30" y="25" fontSize="10" textAnchor="end" fill="currentColor" fillOpacity="0.6">2500</text>
                    <text x="30" y="65" fontSize="10" textAnchor="end" fill="currentColor" fillOpacity="0.6">2000</text>
                    <text x="30" y="105" fontSize="10" textAnchor="end" fill="currentColor" fillOpacity="0.6">1500</text>
                    <text x="30" y="145" fontSize="10" textAnchor="end" fill="currentColor" fillOpacity="0.6">1000</text>
                    <text x="30" y="185" fontSize="10" textAnchor="end" fill="currentColor" fillOpacity="0.6">500</text>
                    
                    {/* Bars */}
                    <rect x="60" y="40" width="30" height="140" fill="currentColor" fillOpacity="0.2" />
                    <rect x="110" y="20" width="30" height="160" fill="currentColor" fillOpacity="0.7" />
                    <rect x="160" y="120" width="30" height="60" fill="currentColor" fillOpacity="0.2" />
                    <rect x="210" y="60" width="30" height="120" fill="currentColor" fillOpacity="0.5" />
                    <rect x="260" y="140" width="30" height="40" fill="currentColor" fillOpacity="0.3" />
                    
                    {/* X-axis labels */}
                    <text x="75" y="195" fontSize="10" textAnchor="middle" fill="currentColor" fillOpacity="0.6">Marketing</text>
                    <text x="125" y="195" fontSize="10" textAnchor="middle" fill="currentColor" fillOpacity="0.6">Development</text>
                    <text x="175" y="195" fontSize="10" textAnchor="middle" fill="currentColor" fillOpacity="0.6">Design</text>
                    <text x="225" y="195" fontSize="10" textAnchor="middle" fill="currentColor" fillOpacity="0.6">Sales</text>
                    <text x="275" y="195" fontSize="10" textAnchor="middle" fill="currentColor" fillOpacity="0.6">Support</text>
                    
                    {/* Value labels */}
                    <text x="75" y="35" fontSize="10" textAnchor="middle" fill="currentColor" fillOpacity="0.8">1250</text>
                    <text x="125" y="15" fontSize="10" textAnchor="middle" fill="currentColor" fillOpacity="0.8">2450</text>
                    <text x="175" y="115" fontSize="10" textAnchor="middle" fill="currentColor" fillOpacity="0.8">850</text>
                    <text x="225" y="55" fontSize="10" textAnchor="middle" fill="currentColor" fillOpacity="0.8">1850</text>
                    <text x="275" y="135" fontSize="10" textAnchor="middle" fill="currentColor" fillOpacity="0.8">650</text>
                  </svg>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Row - Tables and Additional Widgets */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Alerts Widget */}
            <Card className="border-border/70 bg-card/70">
              <CardHeader>
                <CardTitle className="text-lg">Active Alerts</CardTitle>
                <CardDescription>Recent system alerts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockAlerts.map((alert) => (
                    <div key={alert.id} className="flex items-start gap-3 p-3 border border-border rounded-lg">
                      <div className={`p-1 rounded-full ${
                        alert.severity === 'high' ? 'bg-destructive/20' :
                        alert.severity === 'medium' ? 'bg-yellow-500/20' :
                        'bg-blue-500/20'
                      }`}>
                        <AlertTriangle className={`h-4 w-4 ${
                          alert.severity === 'high' ? 'text-destructive' :
                          alert.severity === 'medium' ? 'text-yellow-500' :
                          'text-blue-500'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{alert.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity Table */}
            <Card className="border-border/70 bg-card/70">
              <CardHeader>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
                <CardDescription>Latest user actions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 text-xs font-medium text-muted-foreground">User</th>
                        <th className="text-left py-2 text-xs font-medium text-muted-foreground">Action</th>
                        <th className="text-left py-2 text-xs font-medium text-muted-foreground">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border/50">
                        <td className="py-3 text-sm">John Smith</td>
                        <td className="py-3 text-sm">Created task</td>
                        <td className="py-3 text-sm">Oct 15, 10:30 AM</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 text-sm">Sarah Johnson</td>
                        <td className="py-3 text-sm">Completed task</td>
                        <td className="py-3 text-sm">Oct 15, 9:45 AM</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 text-sm">Michael Chen</td>
                        <td className="py-3 text-sm">Sent message</td>
                        <td className="py-3 text-sm">Oct 15, 8:20 AM</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 text-sm">Emma Wilson</td>
                        <td className="py-3 text-sm">Updated profile</td>
                        <td className="py-3 text-sm">Oct 14, 5:15 PM</td>
                      </tr>
                      <tr>
                        <td className="py-3 text-sm">David Kim</td>
                        <td className="py-3 text-sm">Joined team</td>
                        <td className="py-3 text-sm">Oct 14, 3:40 PM</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;