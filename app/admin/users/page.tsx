"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  LayoutDashboard,
  Users,
  Building2,
  MessageSquare,
  CheckSquare,
  BarChart3,
  FileText,
  Shield,
  Settings,
  Bell,
  Search,
  LogOut,
  Menu,
  X,
  MoreHorizontal,
  Plus,
  Filter,
} from "lucide-react";

const users = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah@acme.com",
    role: "Admin",
    status: "Active",
    avatar: "/professional-woman-headshot.png",
    joinDate: "2023-01-15",
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "michael@startup.io",
    role: "Manager",
    status: "Active",
    avatar: "/professional-man-headshot.png",
    joinDate: "2023-02-20",
  },
  {
    id: 3,
    name: "Emily Davis",
    email: "emily@corp.net",
    role: "Member",
    status: "Pending",
    avatar: "/young-professional-woman.png",
    joinDate: "2023-03-10",
  },
  {
    id: 4,
    name: "James Wilson",
    email: "james@tech.co",
    role: "Admin",
    status: "Active",
    avatar: "/confident-businessman.png",
    joinDate: "2023-01-05",
  },
  {
    id: 5,
    name: "Lisa Anderson",
    email: "lisa@design.studio",
    role: "Member",
    status: "Active",
    avatar: "/creative-professional-woman.png",
    joinDate: "2023-04-12",
  },
];

export default function AdminUsers() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
            <Link
              href="/admin"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all cursor-pointer"
            >
              <LayoutDashboard className="h-5 w-5" />
              Dashboard
            </Link>
            <Link
              href="/admin/users"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition-all cursor-pointer"
            >
              <Users className="h-5 w-5" />
              Users
            </Link>
            <Link
              href="/admin/teams"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all cursor-pointer"
            >
              <Building2 className="h-5 w-5" />
              Teams
            </Link>
            <Link
              href="/admin/messages"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all cursor-pointer"
            >
              <MessageSquare className="h-5 w-5" />
              Messages
            </Link>
            <Link
              href="/admin/tasks"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all cursor-pointer"
            >
              <CheckSquare className="h-5 w-5" />
              Tasks
            </Link>
            <Link
              href="/admin/analytics"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all cursor-pointer"
            >
              <BarChart3 className="h-5 w-5" />
              Analytics
            </Link>
            <Link
              href="/admin/content"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all cursor-pointer"
            >
              <FileText className="h-5 w-5" />
              Content
            </Link>
            <Link
              href="/admin/security"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all cursor-pointer"
            >
              <Shield className="h-5 w-5" />
              Security
            </Link>
            <Link
              href="/admin/settings"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all cursor-pointer"
            >
              <Settings className="h-5 w-5" />
              Settings
            </Link>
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
              placeholder="Search users..."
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
            <Button variant="ghost" size="icon" className="cursor-pointer">
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </header>

        {/* Users Content */}
        <main className="p-6">
          {/* Page Header */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Users</h1>
              <p className="mt-1 text-muted-foreground">Manage your platform users and their permissions</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="cursor-pointer gap-2 bg-transparent">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
              <Button size="sm" className="cursor-pointer gap-2 bg-primary hover:bg-primary/90">
                <Plus className="h-4 w-4" />
                Add User
              </Button>
            </div>
          </div>

          {/* Users Table */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle>All Users</CardTitle>
              <CardDescription>Manage user accounts, roles, and permissions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border">
                      <TableHead className="w-[200px]">User</TableHead>
                      <TableHead className="hidden sm:table-cell">Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="hidden md:table-cell">Join Date</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id} className="border-border">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-9 w-9">
                              <AvatarImage src={user.avatar} alt={user.name} />
                              <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium text-foreground">{user.name}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell text-muted-foreground">{user.email}</TableCell>
                        <TableCell>
                          <Badge variant={user.role === "Admin" ? "default" : "secondary"} className="text-xs">
                            {user.role}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={`text-xs ${
                              user.status === "Active"
                                ? "border-emerald-500/50 text-emerald-500"
                                : "border-amber-500/50 text-amber-500"
                            }`}
                          >
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-muted-foreground">{user.joinDate}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" className="cursor-pointer h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}