"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Settings,
  Building2,
  Users,
  Shield,
  Key,
  CreditCard,
  Zap,
  Palette,
  Globe,
  Mail,
  Code,
  Database,
  Activity,
  BarChart3,
  Eye,
  EyeOff,
  Clock,
  MapPin,
  Bell,
  FileText,
  Calendar,
  Search,
  ChevronDown,
  ChevronRight,
  User,
  UserCheck,
  RotateCcw,
  LogOut,
  Ban,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  BarChart3 as BarChartIcon,
  Filter,
  Plus,
  MoreHorizontal,
  Lock,
  ShieldCheck,
  UserPlus,
  DollarSign,
  Sun,
  Moon,
  Monitor,
  ExternalLink,
  Trash2,
  Edit3,
  Copy,
  Download
} from "lucide-react";

// Define the Flag component since it's not in lucide-react
const Flag = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
  </svg>
);

// Define the UploadIcon component since it's not in lucide-react
const UploadIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

// Mock data for settings
const mockOverviewStats = [
  { id: 1, title: "Organization Name", value: "Conectra Inc.", icon: Building2, color: "text-blue-500" },
  { id: 2, title: "Plan", value: "Enterprise", icon: CreditCard, color: "text-green-500" },
  { id: 3, title: "Active Users", value: "124", icon: Users, color: "text-purple-500" },
  { id: 4, title: "Billing Status", value: "Active", icon: DollarSign, color: "text-yellow-500" },
  { id: 5, title: "Last Backup", value: "2 days ago", icon: Database, color: "text-indigo-500" },
  { id: 6, title: "Critical Alerts", value: "3", icon: AlertCircle, color: "text-red-500" },
];

const mockNavigation = [
  { id: "overview", name: "Overview", icon: Settings, count: 0, expanded: true, children: [] },
  { 
    id: "organization", 
    name: "Organization", 
    icon: Building2, 
    count: 0, 
    expanded: false, 
    children: [
      { id: "org-details", name: "Details", icon: Building2 },
      { id: "org-domain", name: "Domain", icon: Globe },
      { id: "org-branding", name: "Branding", icon: Palette },
    ]
  },
  { 
    id: "team", 
    name: "Team & Members", 
    icon: Users, 
    count: 5, 
    expanded: false, 
    children: [
      { id: "team-list", name: "Members", icon: Users },
      { id: "team-invite", name: "Invite", icon: UserPlus },
      { id: "team-groups", name: "Groups", icon: Users },
    ]
  },
  { 
    id: "auth", 
    name: "Authentication", 
    icon: Shield, 
    count: 0, 
    expanded: false, 
    children: [
      { id: "auth-sso", name: "SSO", icon: Shield },
      { id: "auth-password", name: "Password Policy", icon: Lock },
      { id: "auth-mfa", name: "MFA", icon: ShieldCheck },
    ]
  },
  { 
    id: "roles", 
    name: "Roles & Permissions", 
    icon: UserCheck, 
    count: 0, 
    expanded: false, 
    children: [
      { id: "roles-list", name: "Roles", icon: UserCheck },
      { id: "roles-permissions", name: "Permissions", icon: Shield },
    ]
  },
  { 
    id: "billing", 
    name: "Billing & Plans", 
    icon: CreditCard, 
    count: 0, 
    expanded: false, 
    children: [
      { id: "billing-plan", name: "Plan", icon: CreditCard },
      { id: "billing-invoices", name: "Invoices", icon: FileText },
      { id: "billing-method", name: "Payment", icon: DollarSign },
    ]
  },
  { 
    id: "integrations", 
    name: "Integrations", 
    icon: Zap, 
    count: 0, 
    expanded: false, 
    children: [
      { id: "integrations-list", name: "All Integrations", icon: Zap },
      { id: "webhooks", name: "Webhooks", icon: ExternalLink },
    ]
  },
  { 
    id: "features", 
    name: "Feature Flags", 
    icon: Flag, 
    count: 0, 
    expanded: false, 
    children: [
      { id: "features-list", name: "Flags", icon: Flag },
      { id: "features-rollout", name: "Rollouts", icon: TrendingUp },
    ]
  },
  { 
    id: "appearance", 
    name: "Appearance", 
    icon: Palette, 
    count: 0, 
    expanded: false, 
    children: [
      { id: "appearance-theme", name: "Theme", icon: Palette },
      { id: "appearance-branding", name: "Branding", icon: Palette },
    ]
  },
  { 
    id: "locale", 
    name: "Locales", 
    icon: Globe, 
    count: 0, 
    expanded: false, 
    children: [
      { id: "locale-settings", name: "Settings", icon: Globe },
      { id: "locale-translations", name: "Translations", icon: Globe },
    ]
  },
  { 
    id: "notifications", 
    name: "Notifications", 
    icon: Bell, 
    count: 0, 
    expanded: false, 
    children: [
      { id: "notifications-email", name: "Email", icon: Mail },
      { id: "notifications-channels", name: "Channels", icon: Bell },
    ]
  },
  { 
    id: "developer", 
    name: "Developer", 
    icon: Code, 
    count: 0, 
    expanded: false, 
    children: [
      { id: "developer-keys", name: "API Keys", icon: Key },
      { id: "developer-oauth", name: "OAuth Apps", icon: Key },
      { id: "developer-docs", name: "Documentation", icon: FileText },
    ]
  },
  { 
    id: "backups", 
    name: "Backups", 
    icon: Database, 
    count: 0, 
    expanded: false, 
    children: [
      { id: "backups-schedule", name: "Schedule", icon: Database },
      { id: "backups-export", name: "Export", icon: Download },
    ]
  },
  { 
    id: "advanced", 
    name: "Advanced", 
    icon: Settings, 
    count: 0, 
    expanded: false, 
    children: [
      { id: "advanced-maintenance", name: "Maintenance Mode", icon: Settings },
      { id: "advanced-jobs", name: "System Jobs", icon: Settings },
    ]
  },
  { 
    id: "audit", 
    name: "Audit Log", 
    icon: Activity, 
    count: 12, 
    expanded: false, 
    children: [
      { id: "audit-logs", name: "All Logs", icon: Activity },
      { id: "audit-search", name: "Search", icon: Search },
    ]
  },
  { 
    id: "health", 
    name: "System Health", 
    icon: BarChartIcon, 
    count: 0, 
    expanded: false, 
    children: [
      { id: "health-metrics", name: "Metrics", icon: BarChartIcon },
      { id: "health-status", name: "Status", icon: BarChartIcon },
    ]
  },
];

const mockRecentChanges = [
  { id: 1, user: "Admin User", action: "Updated organization name", time: "2 minutes ago", type: "org" },
  { id: 2, user: "Sarah Johnson", action: "Added new API key", time: "15 minutes ago", type: "dev" },
  { id: 3, user: "System", action: "Scheduled backup", time: "1 hour ago", type: "backup" },
  { id: 4, user: "Michael Chen", action: "Updated role permissions", time: "2 hours ago", type: "role" },
  { id: 5, user: "System", action: "Feature flag toggled", time: "3 hours ago", type: "feature" },
];

const SettingsPage = () => {
  const [activeNav, setActiveNav] = useState("overview");
  const [selectedItem, setSelectedItem] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"details" | "preview" | "history">("details");
  const [expandedSections, setExpandedSections] = useState<string[]>(["organization", "team"]);
  const [showApiKey, setShowApiKey] = useState<number | null>(null);

  const toggleSection = (sectionId: string) => {
    if (expandedSections.includes(sectionId)) {
      setExpandedSections(expandedSections.filter(id => id !== sectionId));
    } else {
      setExpandedSections([...expandedSections, sectionId]);
    }
  };

  const [showConfirmation, setShowConfirmation] = useState(false);
  
  const handleSaveSettings = () => {
    // Show confirmation dialog before saving
    setShowConfirmation(true);
  };
  
  const confirmSave = () => {
    // In a real app, this would save the settings to the backend
    console.log('Saving settings...');
    setShowConfirmation(false);
    // Show success message
    alert('Settings saved successfully!');
  };
  
  const getActiveContent = () => {
    switch(activeNav) {
      case "overview":
        return (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm" className="text-xs">
                            Edit
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Quick Actions */}
            <Card className="border-border/70 bg-card/70">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
                <CardDescription>Common settings actions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <Button variant="outline" className="flex flex-col items-center gap-2 p-4">
                    <UploadIcon className="h-5 w-5" />
                    <span className="text-sm">Upload Logo</span>
                  </Button>
                  <Button variant="outline" className="flex flex-col items-center gap-2 p-4">
                    <CreditCard className="h-5 w-5" />
                    <span className="text-sm">View Billing</span>
                  </Button>
                  <Button variant="outline" className="flex flex-col items-center gap-2 p-4">
                    <UserPlus className="h-5 w-5" />
                    <span className="text-sm">Invite Admin</span>
                  </Button>
                  <Button variant="outline" className="flex flex-col items-center gap-2 p-4">
                    <Database className="h-5 w-5" />
                    <span className="text-sm">Run Backup</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Changes */}
            <Card className="border-border/70 bg-card/70">
              <CardHeader>
                <CardTitle className="text-lg">Recent Changes</CardTitle>
                <CardDescription>Latest system changes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockRecentChanges.map((change) => (
                    <div key={change.id} className="flex items-start gap-3 p-3 border border-border rounded-lg">
                      <div className="p-1 rounded-full bg-primary/20">
                        <Settings className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{change.user} {change.action}</p>
                        <p className="text-xs text-muted-foreground mt-1">{change.time}</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );
      case "org-details":
        return (
          <div className="space-y-6">
            <Card className="border-border/70 bg-card/70">
              <CardHeader>
                <CardTitle>Organization Details</CardTitle>
                <CardDescription>Basic information about your organization</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">Organization Name</label>
                    <input
                      type="text"
                      className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      defaultValue="Conectra Inc."
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Legal Name</label>
                    <input
                      type="text"
                      className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      defaultValue="Conectra Incorporated"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Primary Contact</label>
                    <input
                      type="email"
                      className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      defaultValue="admin@conectra.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Tax ID</label>
                    <input
                      type="text"
                      className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      defaultValue="12-3456789"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-foreground">Address</label>
                  <textarea
                    className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary min-h-[80px]"
                    defaultValue="123 Main Street, Suite 100, New York, NY 10001"
                    required
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">Default Timezone</label>
                    <select
                      className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      defaultValue="America/New_York"
                    >
                      <option value="America/New_York">Eastern Time (US & Canada)</option>
                      <option value="America/Chicago">Central Time (US & Canada)</option>
                      <option value="America/Denver">Mountain Time (US & Canada)</option>
                      <option value="America/Los_Angeles">Pacific Time (US & Canada)</option>
                      <option value="UTC">Coordinated Universal Time</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Default Locale</label>
                    <select
                      className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      defaultValue="en-US"
                    >
                      <option value="en-US">English (US)</option>
                      <option value="en-GB">English (UK)</option>
                      <option value="es-ES">Spanish (Spain)</option>
                      <option value="fr-FR">French (France)</option>
                      <option value="de-DE">German (Germany)</option>
                    </select>
                  </div>
                </div>
                
                <div className="pt-4 flex justify-end">
                  <Button onClick={handleSaveSettings}>Save Changes</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      case "team-list":
        return (
          <div className="space-y-6">
            <Card className="border-border/70 bg-card/70">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Team Members</CardTitle>
                  <CardDescription>Manage your organization members</CardDescription>
                </div>
                <Button>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Invite Member
                </Button>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 text-xs font-medium text-muted-foreground">Member</th>
                        <th className="text-left py-2 text-xs font-medium text-muted-foreground">Role</th>
                        <th className="text-left py-2 text-xs font-medium text-muted-foreground">Status</th>
                        <th className="text-left py-2 text-xs font-medium text-muted-foreground">Last Login</th>
                        <th className="text-left py-2 text-xs font-medium text-muted-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border/50">
                        <td className="py-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src="/admin-user-avatar.png" alt="Admin" />
                              <AvatarFallback>AD</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">Admin User</div>
                              <div className="text-xs text-muted-foreground">admin@workconnect.app</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3">
                          <Badge variant="secondary">Admin</Badge>
                        </td>
                        <td className="py-3">
                          <Badge variant="default">Active</Badge>
                        </td>
                        <td className="py-3 text-sm">Oct 15, 2023</td>
                        <td className="py-3">
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src="/avatar1.png" alt="Sarah" />
                              <AvatarFallback>SJ</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">Sarah Johnson</div>
                              <div className="text-xs text-muted-foreground">sarah@workconnect.app</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3">
                          <Badge variant="secondary">Editor</Badge>
                        </td>
                        <td className="py-3">
                          <Badge variant="default">Active</Badge>
                        </td>
                        <td className="py-3 text-sm">Oct 14, 2023</td>
                        <td className="py-3">
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src="/avatar2.png" alt="Michael" />
                              <AvatarFallback>MC</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">Michael Chen</div>
                              <div className="text-xs text-muted-foreground">michael@workconnect.app</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3">
                          <Badge variant="secondary">Manager</Badge>
                        </td>
                        <td className="py-3">
                          <Badge variant="default">Active</Badge>
                        </td>
                        <td className="py-3 text-sm">Oct 13, 2023</td>
                        <td className="py-3">
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      case "roles-list":
        return (
          <div className="space-y-6">
            <Card className="border-border/70 bg-card/70">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Roles & Permissions</CardTitle>
                  <CardDescription>Manage user roles and permissions</CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Role
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border border-border rounded-lg">
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium">Admin</h3>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="outline" size="sm">Delete</Button>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">Full access to all features and settings</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <Badge variant="secondary" className="text-xs">All permissions</Badge>
                    </div>
                  </div>
                  
                  <div className="p-4 border border-border rounded-lg">
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium">Editor</h3>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="outline" size="sm">Delete</Button>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">Can edit content and manage team tasks</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <Badge variant="secondary" className="text-xs">Content editing</Badge>
                      <Badge variant="secondary" className="text-xs">Task management</Badge>
                      <Badge variant="secondary" className="text-xs">Team collaboration</Badge>
                    </div>
                  </div>
                  
                  <div className="p-4 border border-border rounded-lg">
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium">Viewer</h3>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="outline" size="sm">Delete</Button>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">Can view content and participate in discussions</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <Badge variant="secondary" className="text-xs">View only</Badge>
                      <Badge variant="secondary" className="text-xs">Comments</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      case "billing-plan":
        return (
          <div className="space-y-6">
            <Card className="border-border/70 bg-card/70">
              <CardHeader>
                <CardTitle>Current Plan</CardTitle>
                <CardDescription>Manage your subscription and billing information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="border border-border rounded-lg p-4 text-center">
                    <h3 className="font-medium">Starter</h3>
                    <p className="text-2xl font-bold mt-2">$29</p>
                    <p className="text-sm text-muted-foreground">per month</p>
                    <ul className="mt-4 space-y-2 text-sm">
                      <li>Up to 10 users</li>
                      <li>Basic features</li>
                      <li>Email support</li>
                    </ul>
                  </div>
                  
                  <div className="border-2 border-primary rounded-lg p-4 text-center bg-primary/5">
                    <h3 className="font-medium">Enterprise</h3>
                    <p className="text-2xl font-bold mt-2">$99</p>
                    <p className="text-sm text-muted-foreground">per month</p>
                    <ul className="mt-4 space-y-2 text-sm">
                      <li>Unlimited users</li>
                      <li>All features</li>
                      <li>Priority support</li>
                      <li>Advanced security</li>
                    </ul>
                    <Badge variant="default" className="mt-4">Current Plan</Badge>
                  </div>
                  
                  <div className="border border-border rounded-lg p-4 text-center">
                    <h3 className="font-medium">Custom</h3>
                    <p className="text-2xl font-bold mt-2">Contact</p>
                    <p className="text-sm text-muted-foreground">for pricing</p>
                    <ul className="mt-4 space-y-2 text-sm">
                      <li>Custom features</li>
                      <li>Dedicated support</li>
                      <li>SLA guarantee</li>
                      <li>On-premise option</li>
                    </ul>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-border">
                  <h3 className="font-medium mb-2">Billing Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground">Payment Method</label>
                      <div className="mt-1 p-3 border border-input rounded-lg bg-background text-sm">
                        Visa ending in 4242
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground">Next Invoice</label>
                      <div className="mt-1 p-3 border border-input rounded-lg bg-background text-sm">
                        $99.00 on Nov 1, 2023
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 flex justify-end">
                  <Button>Manage Subscription</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      default:
        return (
          <Card className="border-border/70 bg-card/70">
            <CardHeader>
              <CardTitle>Settings</CardTitle>
              <CardDescription>
                {activeNav.includes('org') ? 'Organization settings' : 
                 activeNav.includes('team') ? 'Team management' : 
                 activeNav.includes('auth') ? 'Authentication settings' : 
                 activeNav.includes('role') ? 'Role and permission management' : 
                 activeNav.includes('billing') ? 'Billing and subscription' : 
                 'Configure your application settings'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Settings className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">
                  {activeNav.includes('org') ? 'Organization Settings' : 
                   activeNav.includes('team') ? 'Team Management' : 
                   activeNav.includes('auth') ? 'Authentication Settings' : 
                   activeNav.includes('role') ? 'Role Management' : 
                   activeNav.includes('billing') ? 'Billing Settings' : 
                   'Settings Panel'}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {activeNav.includes('org') ? 'Manage your organization details and settings' : 
                   activeNav.includes('team') ? 'Manage your team members and invitations' : 
                   activeNav.includes('auth') ? 'Configure authentication and security settings' : 
                   activeNav.includes('role') ? 'Manage roles and permissions' : 
                   activeNav.includes('billing') ? 'Manage billing and subscription' : 
                   'Configure application settings'}
                </p>
                <Button>Configure Settings</Button>
              </div>
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <div className="p-6">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your organization and application settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column - Navigation */}
        <div className="lg:col-span-3">
          <Card className="border-border/50 bg-card/70">
            <CardHeader>
              <CardTitle className="text-base">Settings Navigation</CardTitle>
              <CardDescription className="text-xs">Configure your application</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {mockNavigation.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={item.id}>
                      <div 
                        className={`flex items-center justify-between gap-2.5 p-2.5 rounded-md cursor-pointer text-sm ${
                          activeNav === item.id 
                            ? "bg-primary/10 border border-primary" 
                            : "hover:bg-muted/50"
                        }`}
                        onClick={() => {
                          if (item.children && item.children.length > 0) {
                            toggleSection(item.id);
                          } else {
                            setActiveNav(item.id);
                          }
                        }}
                      >
                        <div className="flex items-center gap-2">
                          {item.children && item.children.length > 0 ? (
                            expandedSections.includes(item.id) ? 
                              <ChevronDown className="h-4 w-4" /> : 
                              <ChevronRight className="h-4 w-4" />
                          ) : null}
                          <IconComponent className="h-4 w-4" />
                          <span>{item.name}</span>
                        </div>
                        {item.count > 0 && (
                          <Badge variant="outline" className="text-xs">
                            {item.count}
                          </Badge>
                        )}
                      </div>
                      
                      {item.children && item.children.length > 0 && expandedSections.includes(item.id) && (
                        <div className="ml-6 mt-1 space-y-1">
                          {item.children.map((child) => {
                            const ChildIconComponent = child.icon;
                            return (
                              <div 
                                key={child.id}
                                className={`flex items-center gap-2.5 p-2.5 rounded-md cursor-pointer text-sm ${
                                  activeNav === child.id 
                                    ? "bg-primary/10 border border-primary" 
                                    : "hover:bg-muted/50"
                                }`}
                                onClick={() => setActiveNav(child.id)}
                              >
                                <ChildIconComponent className="h-3.5 w-3.5" />
                                <span>{child.name}</span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Column - Content */}
        <div className="lg:col-span-6">
          <Card className="border-border/30 bg-background">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <div>
                <CardTitle className="text-xl">
                  {activeNav.includes('org') ? 'Organization Settings' : 
                   activeNav.includes('team') ? 'Team Management' : 
                   activeNav.includes('auth') ? 'Authentication' : 
                   activeNav.includes('role') ? 'Roles & Permissions' : 
                   activeNav.includes('billing') ? 'Billing & Plans' : 
                   activeNav.includes('overview') ? 'Settings Overview' : 
                   'Settings'}
                </CardTitle>
                <CardDescription className="text-sm">
                  {activeNav.includes('org') ? 'Manage your organization details' : 
                   activeNav.includes('team') ? 'Manage your team members' : 
                   activeNav.includes('auth') ? 'Configure authentication settings' : 
                   activeNav.includes('role') ? 'Manage roles and permissions' : 
                   activeNav.includes('billing') ? 'Manage billing and subscription' : 
                   activeNav.includes('overview') ? 'Overview of your settings' : 
                   'Configure application settings'}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              {getActiveContent()}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Detail Panel / Help */}
        <div className="lg:col-span-3">
          <Card className="border-border/30 bg-background">
            <CardHeader>
              <CardTitle className="text-lg">Help & Audit</CardTitle>
              <CardDescription>Contextual help and recent changes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Recent Changes</h4>
                  <div className="space-y-2">
                    {mockRecentChanges.slice(0, 3).map((change) => (
                      <div key={change.id} className="p-2 bg-muted rounded-lg text-sm">
                        <div className="font-medium">{change.user}</div>
                        <div className="text-muted-foreground">{change.action}</div>
                        <div className="text-xs text-muted-foreground">{change.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">Quick Help</h4>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <FileText className="h-4 w-4 mr-2" />
                      View Documentation
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Mail className="h-4 w-4 mr-2" />
                      Contact Support
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Activity className="h-4 w-4 mr-2" />
                      View Audit Log
                    </Button>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-border">
                  <h4 className="font-medium mb-2">Safety Information</h4>
                  <div className="text-sm text-muted-foreground">
                    <p className="mb-2">Changes to critical settings require confirmation and are audited.</p>
                    <p>For security reasons, some changes may require additional verification.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* Confirmation Dialog */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-lg">Confirm Changes</CardTitle>
              <CardDescription>Are you sure you want to save these settings?</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end gap-2 pt-2">
                <Button 
                  variant="outline" 
                  onClick={() => setShowConfirmation(false)}
                >
                  Cancel
                </Button>
                <Button 
                  onClick={confirmSave}
                >
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};



export default SettingsPage;