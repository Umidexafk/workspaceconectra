"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/theme-toggle";
import { usePermissions } from "@/components/auth/permissions";
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  CheckSquare,
  BarChart3,
  Settings,
  Bell,
  Search,
  LogOut,
  Menu,
  X,
  FileText,
  Building2,
  Shield,
} from "lucide-react";

// Mock data for tasks (for badge indicators)
const mockTasks = [
  {
    id: 1,
    title: "Design new landing page",
    description: "Create a modern landing page for the new product launch",
    assignees: [{ id: 2, name: "Sarah Johnson", role: "Member", avatar: "/avatar1.png" }, { id: 3, name: "Michael Chen", role: "Manager", avatar: "/avatar2.png" }],
    dueDate: "2023-10-20T10:00:00Z",
    priority: "high",
    status: "in-progress",
    pinned: true,
    createdAt: "2023-10-15T09:00:00Z",
    assignedBy: { id: 1, name: "Admin User", role: "Admin", avatar: "/admin-user-avatar.png" }
  },
  {
    id: 2,
    title: "Fix login authentication bug",
    description: "Users are experiencing issues with login authentication",
    assignees: [{ id: 4, name: "Emma Wilson", role: "Member", avatar: "/avatar3.png" }],
    dueDate: "2023-10-18T15:00:00Z",
    priority: "high",
    status: "todo",
    pinned: false,
    createdAt: "2023-10-16T14:00:00Z",
    assignedBy: { id: 1, name: "Admin User", role: "Admin", avatar: "/admin-user-avatar.png" }
  },
  {
    id: 3,
    title: "Update documentation",
    description: "Update API documentation for the new features",
    assignees: [{ id: 5, name: "David Kim", role: "Member", avatar: "/avatar4.png" }],
    dueDate: "2023-10-25T12:00:00Z",
    priority: "medium",
    status: "done",
    pinned: false,
    createdAt: "2023-10-14T11:00:00Z",
    assignedBy: { id: 1, name: "Admin User", role: "Admin", avatar: "/admin-user-avatar.png" }
  },
  {
    id: 4,
    title: "Prepare Q4 report",
    description: "Compile quarterly performance report for stakeholders",
    assignees: [{ id: 3, name: "Michael Chen", role: "Manager", avatar: "/avatar2.png" }],
    dueDate: "2023-10-17T09:00:00Z",
    priority: "high",
    status: "todo",
    pinned: false,
    createdAt: "2023-10-13T16:00:00Z",
    assignedBy: { id: 1, name: "Admin User", role: "Admin", avatar: "/admin-user-avatar.png" }
  },
  {
    id: 5,
    title: "Team meeting preparation",
    description: "Prepare agenda and materials for weekly team meeting",
    assignees: [{ id: 2, name: "Sarah Johnson", role: "Member", avatar: "/avatar1.png" }],
    dueDate: "2023-10-19T08:00:00Z",
    priority: "low",
    status: "in-progress",
    pinned: false,
    createdAt: "2023-10-15T10:30:00Z",
    assignedBy: { id: 1, name: "Admin User", role: "Admin", avatar: "/admin-user-avatar.png" }
  }
];

// Mock data for content (for badge indicators)
const mockContent = [
  {
    id: 1,
    title: "Getting Started with Conectra",
    status: "published",
    author: { name: "Admin User", avatar: "/admin-user-avatar.png" },
    lastUpdated: "2023-10-15T10:30:00Z"
  },
  {
    id: 2,
    title: "New Feature Release: Task Management",
    status: "scheduled",
    author: { name: "Admin User", avatar: "/admin-user-avatar.png" },
    lastUpdated: "2023-10-14T14:20:00Z"
  },
  {
    id: 3,
    title: "Best Practices for Team Communication",
    status: "draft",
    author: { name: "Emma Wilson", avatar: "/avatar3.png" },
    lastUpdated: "2023-10-13T16:45:00Z"
  },
  {
    id: 4,
    title: "Privacy Policy Update",
    status: "in-review",
    author: { name: "David Kim", avatar: "/avatar4.png" },
    lastUpdated: "2023-10-12T11:30:00Z"
  }
];

// Mock data for security (for badge indicators)
const mockSecurity = [
  {
    id: 1,
    title: "Unusual login activity",
    critical: true,
    pendingReview: false
  },
  {
    id: 2,
    title: "API key not used in 90 days",
    critical: false,
    pendingReview: false
  },
  {
    id: 3,
    title: "MFA not enabled",
    critical: false,
    pendingReview: true
  }
];

interface SidebarLink {
  href: string;
  icon: any;
  label: string;
  permission?: keyof import('@/components/auth/permissions').UserPermissions;
}

const allSidebarLinks: SidebarLink[] = [
  { href: "/admin", icon: LayoutDashboard, label: "Dashboard", permission: "canViewDashboard" },
  { href: "/admin/users", icon: Users, label: "Users", permission: "canViewUsers" },
  { href: "/admin/teams", icon: Building2, label: "Teams", permission: "canViewTeams" },
  { href: "/admin/messages", icon: MessageSquare, label: "Messages", permission: "canViewMessages" },
  { href: "/admin/tasks", icon: CheckSquare, label: "Tasks", permission: "canViewTasks" },
  { href: "/admin/analytics", icon: BarChart3, label: "Analytics", permission: "canViewAnalytics" },
  { href: "/admin/content", icon: FileText, label: "Content", permission: "canViewContent" },
  { href: "/admin/security", icon: Shield, label: "Security", permission: "canViewSecurity" },
  { href: "/admin/settings", icon: Settings, label: "Settings", permission: "canViewSettings" },
];

interface AdminSidebarProps {
  children: React.ReactNode;
}

export default function AdminSidebar({ children }: AdminSidebarProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const { hasPermission } = usePermissions();

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-border bg-card transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between border-b border-border px-6">
            <Link href="/" className="flex items-center gap-3 cursor-pointer">
              <div className="relative flex h-8 w-8 items-center justify-center">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary to-accent" />
                <span className="relative text-sm font-bold text-primary-foreground">C</span>
              </div>
              <span className="text-lg font-semibold">
                Conec<span className="text-primary">tra</span>
              </span>
            </Link>
            <button
              className="cursor-pointer rounded-lg p-1 hover:bg-muted lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 p-4">
            {allSidebarLinks.filter(link => {
              // If no permission is specified, show the link
              if (!link.permission) return true;
                        
              // Otherwise, check if the user has the required permission
              return hasPermission(link.permission);
            }).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all cursor-pointer ${
                  (pathname === link.href || 
                    (link.href !== '/admin' && pathname.startsWith(link.href + '/')) ||
                    (pathname === '/admin' && link.href === '/admin'))
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <div className="relative">
                  <link.icon className="h-5 w-5" />
                  {link.href === '/admin/tasks' && (
                    <>
                      <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-xs text-white flex items-center justify-center">
                        {mockTasks.filter(t => t.status !== 'done').length}
                      </span>
                      {mockTasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'done').length > 0 && (
                        <span className="absolute -top-1 -right-3 h-2 w-2 rounded-full bg-destructive" />
                      )}
                    </>
                  )}
                  {link.href === '/admin/analytics' && (
                    <>
                      {5 > 0 && ( // Placeholder for unread alerts count
                        <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-destructive" />
                      )}
                    </>
                  )}
                  {link.href === '/admin/content' && (
                    <>
                      <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-xs text-white flex items-center justify-center">
                        {mockContent.filter(c => c.status === 'draft' || c.status === 'scheduled').length}
                      </span>
                      {mockContent.filter(c => c.status === 'failed').length > 0 && ( // Red dot for failed scheduled publishes
                        <span className="absolute -top-1 -right-3 h-2 w-2 rounded-full bg-destructive" />
                      )}
                    </>
                  )}
                  {link.href === '/admin/security' && (
                    <>
                      <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-xs text-white flex items-center justify-center">
                        {mockSecurity.filter(s => s.critical === true).length}
                      </span>
                      {mockSecurity.filter(s => s.pendingReview === true).length > 0 && ( // Badge for pending access reviews
                        <span className="absolute -top-1 -right-3 h-2 w-2 rounded-full bg-yellow-500" />
                      )}
                    </>
                  )}
                </div>
                {link.label}
              </Link>
            ))}
          </nav>

          {/* User Profile */}
          <div className="border-t border-border p-4">
            <div className="flex items-center gap-3 rounded-xl bg-muted/50 p-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src="/admin-user-avatar.png" alt="Admin" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              <div className="flex-1 truncate">
                <p className="text-sm font-medium text-foreground">Admin User</p>
                <p className="text-xs text-muted-foreground truncate">admin@workconnect.app</p>
              </div>
              <Button variant="ghost" size="icon" className="cursor-pointer h-8 w-8" asChild>
                <Link href="/">
                  <LogOut className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-card/80 px-6 backdrop-blur-xl">
          <button
            className="cursor-pointer rounded-lg p-2 hover:bg-muted lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Search */}
          <div className="flex flex-1 items-center gap-2 rounded-xl border border-border bg-muted/30 px-4 py-2 max-w-md">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search users, teams, tasks..."
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <kbd className="hidden rounded-md border border-border bg-muted px-2 py-0.5 text-xs text-muted-foreground sm:block">
              ⌘K
            </kbd>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative cursor-pointer">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-destructive" />
            </Button>
            <ThemeToggle />
            <Button variant="ghost" size="icon" className="cursor-pointer">
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </header>

        {/* Page Content */}
        <main>{children}</main>
      </div>
    </div>
  );
}