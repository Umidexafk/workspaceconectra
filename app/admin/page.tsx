"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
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
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  FileText,
  Building2,
  Shield,
  ChevronDown,
  Plus,
  Filter,
  Calendar,
  User,
  LayoutDashboard,
} from "lucide-react"

const stats = [
  {
    label: "Total Users",
    value: "12,847",
    change: "+12.5%",
    trend: "up",
    icon: Users,
  },
  {
    label: "Active Teams",
    value: "482",
    change: "+8.2%",
    trend: "up",
    icon: Building2,
  },
  {
    label: "Tasks Completed",
    value: "34,521",
    change: "+24.3%",
    trend: "up",
    icon: CheckSquare,
  },
  {
    label: "Messages Sent",
    value: "1.2M",
    change: "-2.1%",
    trend: "down",
    icon: MessageSquare,
  },
];

const recentUsers = [
  {
    name: "Sarah Johnson",
    email: "sarah@acme.com",
    role: "Admin",
    status: "Active",
    avatar: "/professional-woman-headshot.png",
  },
  {
    name: "Michael Chen",
    email: "michael@startup.io",
    role: "Manager",
    status: "Active",
    avatar: "/professional-man-headshot.png",
  },
  {
    name: "Emily Davis",
    email: "emily@corp.net",
    role: "Member",
    status: "Pending",
    avatar: "/young-professional-woman.png",
  },
  {
    name: "James Wilson",
    email: "james@tech.co",
    role: "Admin",
    status: "Active",
    avatar: "/confident-businessman.png",
  },
  {
    name: "Lisa Anderson",
    email: "lisa@design.studio",
    role: "Member",
    status: "Active",
    avatar: "/creative-professional-woman.png",
  },
];

const recentActivity = [
  { action: "New user registered", user: "Sarah Johnson", time: "2 minutes ago", type: "user" },
  { action: "Team created", user: "Michael Chen", time: "15 minutes ago", type: "team" },
  { action: "Task completed", user: "Emily Davis", time: "32 minutes ago", type: "task" },
  { action: "Message flagged", user: "System", time: "1 hour ago", type: "message" },
  { action: "Security alert", user: "System", time: "2 hours ago", type: "security" },
];

export default function AdminDashboard() {
  return (
    <main className="p-6">
      {/* Page Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Dashboard</h1>
          <p className="mt-1 text-muted-foreground">Welcome back! Here's what's happening.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="cursor-pointer gap-2 bg-transparent">
            <Calendar className="h-4 w-4" />
            Last 30 days
            <ChevronDown className="h-4 w-4" />
          </Button>
          <Button size="sm" className="cursor-pointer gap-2 bg-primary hover:bg-primary/90">
            <Plus className="h-4 w-4" />
            Add User
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="relative overflow-hidden border-border/50 bg-card/50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="mt-2 text-3xl font-bold text-foreground">{stat.value}</p>
                  <div className="mt-2 flex items-center gap-1">
                    {stat.trend === "up" ? (
                      <ArrowUpRight className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-500" />
                    )}
                    <span
                      className={`text-sm font-medium ${stat.trend === "up" ? "text-emerald-500" : "text-red-500"}`}
                    >
                      {stat.change}
                    </span>
                    <span className="text-sm text-muted-foreground">vs last month</span>
                  </div>
                </div>
                <div className="rounded-xl bg-primary/10 p-3">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts and Tables */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Activity Chart */}
        <Card className="lg:col-span-2 border-border/50 bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>User Activity</CardTitle>
              <CardDescription>Daily active users over the last 30 days</CardDescription>
            </div>
            <Button variant="outline" size="sm" className="cursor-pointer gap-2 bg-transparent">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              {/* Chart visualization */}
              <div className="flex h-full items-end gap-2">
                {Array.from({ length: 30 }).map((_, i) => {
                  // Use stable, predetermined heights to prevent hydration mismatch
                  const heights = [
                    45, 52, 78, 65, 40, 60, 72, 55, 80, 70,
                    68, 75, 62, 58, 70, 65, 50, 67, 75, 82,
                    70, 65, 60, 55, 72, 68, 75, 70, 62, 58
                  ];
                  return (
                    <div
                      key={i}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-primary/50 to-primary transition-all hover:from-primary/70 hover:to-primary/90"
                      style={{ height: `${heights[i] || 50}%` }}
                    />
                  );
                })}
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
              <span>Nov 17</span>
              <span>Dec 17</span>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest actions across the platform</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex items-start gap-3">
                <div
                  className={`mt-1 h-2 w-2 rounded-full ${
                    activity.type === "user"
                      ? "bg-emerald-500"
                      : activity.type === "team"
                        ? "bg-blue-500"
                        : activity.type === "task"
                          ? "bg-amber-500"
                          : activity.type === "security"
                            ? "bg-red-500"
                            : "bg-muted-foreground"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">
                    {activity.user} · {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Users Table */}
      <Card className="mt-6 border-border/50 bg-card/50">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Users</CardTitle>
            <CardDescription>Newly registered users on the platform</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="cursor-pointer bg-transparent">
            View All
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="pb-3 text-sm font-medium text-muted-foreground">User</th>
                  <th className="pb-3 text-sm font-medium text-muted-foreground hidden sm:table-cell">Email</th>
                  <th className="pb-3 text-sm font-medium text-muted-foreground">Role</th>
                  <th className="pb-3 text-sm font-medium text-muted-foreground">Status</th>
                  <th className="pb-3 text-sm font-medium text-muted-foreground"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {recentUsers.map((user) => (
                  <tr key={user.email} className="group">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                          <AvatarFallback>
                            {user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-foreground">{user.name}</span>
                      </div>
                    </td>
                    <td className="py-4 text-sm text-muted-foreground hidden sm:table-cell">{user.email}</td>
                    <td className="py-4">
                      <Badge variant={user.role === "Admin" ? "default" : "secondary"} className="text-xs">
                        {user.role}
                      </Badge>
                    </td>
                    <td className="py-4">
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
                    </td>
                    <td className="py-4">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="cursor-pointer h-8 w-8 opacity-0 group-hover:opacity-100"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}