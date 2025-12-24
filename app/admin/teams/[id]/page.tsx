"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Users, 
  Pencil, 
  Archive, 
  Trash2, 
  Plus, 
  MoreHorizontal, 
  ChevronDown, 
  Eye,
  Check,
  X,
  MessageSquare,
  Pin,
  Reply,
  Edit3,
  ThumbsUp,
  Paperclip,
  Bold,
  AtSign,
  Smile
} from "lucide-react";

// Mock data for team details
const mockTeam = {
  id: 1,
  name: "Marketing Team",
  description: "Handles all marketing campaigns and promotions",
  members: 8,
  status: "Active",
  color: "bg-blue-500"
};

// Mock data for team members
const mockMembers = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah@company.com",
    role: "Admin",
    status: "Active",
    joinedDate: "2023-05-15",
    avatar: "/avatar1.png"
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "michael@company.com",
    role: "Manager",
    status: "Active",
    joinedDate: "2023-06-20",
    avatar: "/avatar2.png"
  },
  {
    id: 3,
    name: "Emily Davis",
    email: "emily@company.com",
    role: "Member",
    status: "Active",
    joinedDate: "2023-07-10",
    avatar: "/avatar3.png"
  },
  {
    id: 4,
    name: "James Wilson",
    email: "james@company.com",
    role: "Member",
    status: "Pending",
    joinedDate: "2023-08-05",
    avatar: "/avatar4.png"
  }
];

const TeamDetailsPage = () => {
  const [activeTab, setActiveTab] = useState<"members" | "roles" | "activity">("members");

  const [selectedMembers, setSelectedMembers] = useState<number[]>([]);
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [roleEditMode, setRoleEditMode] = useState<number | null>(null);
  const [newRole, setNewRole] = useState("");
  const [expandedMember, setExpandedMember] = useState<number | null>(null);

  const toggleMemberSelection = (id: number) => {
    if (selectedMembers.includes(id)) {
      setSelectedMembers(selectedMembers.filter(memberId => memberId !== id));
    } else {
      setSelectedMembers([...selectedMembers, id]);
    }
  };

  const toggleAllMembers = () => {
    if (selectedMembers.length === mockMembers.length) {
      setSelectedMembers([]);
    } else {
      setSelectedMembers(mockMembers.map(member => member.id));
    }
  };

  const handleRoleChange = (id: number, role: string) => {
    setRoleEditMode(null);
    // In a real app, this would update the member's role via API
    console.log(`Changed role for member ${id} to ${role}`);
  };

  const roleOptions = ["Admin", "Manager", "Member", "Viewer"];

  
  return (
    <div className="p-6">
      {/* Team Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className={`h-16 w-16 rounded-xl ${mockTeam.color} flex items-center justify-center`}>
              <Users className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{mockTeam.name}</h1>
              <p className="text-muted-foreground">{mockTeam.description}</p>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-sm text-muted-foreground">
                  {mockTeam.members} members
                </span>
                <Badge variant={mockTeam.status === "Active" ? "default" : "secondary"}>
                  {mockTeam.status}
                </Badge>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              Add Members
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Pencil className="h-4 w-4" />
              Edit
            </Button>
            <Button variant="outline" size="sm" className="gap-2 text-destructive hover:text-destructive">
              <Archive className="h-4 w-4" />
              Archive
            </Button>
            <Button variant="destructive" size="sm" className="gap-2">
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border mb-6">
        <nav className="flex space-x-8">
          <button
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === "members"
                ? "border-primary text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("members")}
          >
            Members
          </button>
          <button
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === "roles"
                ? "border-primary text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("roles")}
          >
            Roles & Permissions
          </button>
          <button
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === "activity"
                ? "border-primary text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("activity")}
          >
            Activity
          </button>
        </nav>
      </div>

      {/* Members Tab */}
      {activeTab === "members" && (
        <div>
          {/* Members Table */}
          <Card className="border-border/50 bg-card/50">
            <CardContent className="p-0">
              <table className="w-full">
                <thead className="border-b border-border">
                  <tr>
                    <th className="py-3 px-4 w-12">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-input text-primary focus:ring-primary"
                        checked={selectedMembers.length === mockMembers.length && mockMembers.length > 0}
                        onChange={toggleAllMembers}
                      />
                    </th>
                    <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Name</th>
                    <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Email</th>
                    <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Role</th>
                    <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Status</th>
                    <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Joined Date</th>
                    <th className="py-3 px-4 text-right text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {mockMembers.map((member) => (
                    <React.Fragment key={member.id}>
                      <tr 
                        className={`hover:bg-muted/50 ${selectedMembers.includes(member.id) ? "bg-muted/30" : ""}`}
                        onClick={() => setExpandedMember(expandedMember === member.id ? null : member.id)}
                      >
                        <td className="py-3 px-4">
                          <input
                            type="checkbox"
                            className="h-4 w-4 rounded border-input text-primary focus:ring-primary"
                            checked={selectedMembers.includes(member.id)}
                            onChange={() => toggleMemberSelection(member.id)}
                            onClick={(e) => e.stopPropagation()}
                          />
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-9 w-9">
                              <AvatarImage src={member.avatar} alt={member.name} />
                              <AvatarFallback>
                                {member.name.split(" ").map(n => n[0]).join("")}
                              </AvatarFallback>
                            </Avatar>
                            <span className="font-medium text-foreground">{member.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-sm text-muted-foreground">{member.email}</td>
                        <td className="py-3 px-4">
                          {roleEditMode === member.id ? (
                            <div className="flex items-center gap-2">
                              <select
                                value={newRole || member.role}
                                onChange={(e) => setNewRole(e.target.value)}
                                className="border border-input rounded px-2 py-1 text-sm bg-background"
                                autoFocus
                              >
                                {roleOptions.map(role => (
                                  <option key={role} value={role}>{role}</option>
                                ))}
                              </select>
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleRoleChange(member.id, newRole || member.role);
                                }}
                                className="text-green-500 hover:text-green-700"
                              >
                                <Check className="h-4 w-4" />
                              </button>
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setRoleEditMode(null);
                                  setNewRole("");
                                }}
                                className="text-destructive hover:text-destructive/80"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </div>
                          ) : (
                            <Badge 
                              variant={member.role === "Admin" ? "default" : 
                                      member.role === "Manager" ? "secondary" : 
                                      "outline"}
                              className="text-xs cursor-pointer"
                              onClick={(e) => {
                                e.stopPropagation();
                                setRoleEditMode(member.id);
                                setNewRole(member.role);
                              }}
                            >
                              {member.role}
                            </Badge>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <Badge 
                            variant={member.status === "Active" ? "default" : "secondary"}
                            className={`text-xs ${
                              member.status === "Active" 
                                ? "border-emerald-500/50 text-emerald-500" 
                                : "border-amber-500/50 text-amber-500"
                            }`}
                          >
                            {member.status}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-sm text-muted-foreground">
                          {new Date(member.joinedDate).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 cursor-pointer"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                      {expandedMember === member.id && (
                        <tr className="bg-muted/20">
                          <td colSpan={7} className="py-4 px-4">
                            <div className="flex items-center justify-between">
                              <div className="text-sm">
                                <p className="font-medium">Quick Details</p>
                                <p className="text-muted-foreground">Joined: {new Date(member.joinedDate).toLocaleDateString()}</p>
                                <p className="text-muted-foreground">Last Active: 2 days ago</p>
                              </div>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <Eye className="h-4 w-4 mr-2" />
                                View Profile
                              </Button>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>

          {/* Bulk Actions Bar */}
          {selectedMembers.length > 0 && (
            <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded-lg shadow-lg p-3 flex items-center gap-3">
              <span className="text-sm font-medium">
                {selectedMembers.length} member{selectedMembers.length !== 1 ? 's' : ''} selected
              </span>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  setRoleEditMode(null);
                  setNewRole("");
                }}
              >
                Change Role
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  // Remove selected members
                  setSelectedMembers([]);
                }}
              >
                Remove from team
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  // Export selected
                }}
              >
                Export
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setSelectedMembers([])}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Roles & Permissions Tab */}
      {activeTab === "roles" && (
        <div className="space-y-6">
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle>Role Management</CardTitle>
              <CardDescription>Manage roles and permissions for this team</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {roleOptions.map((role) => (
                <div key={role} className="border border-border rounded-lg p-4">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-medium">{role}</h3>
                    <Button variant="outline" size="sm">Edit Permissions</Button>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span>View team</span>
                      <Check className="h-4 w-4 text-green-500" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Edit team details</span>
                      <Check className={`h-4 w-4 ${role === "Admin" || role === "Manager" ? "text-green-500" : "text-muted-foreground"}`} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Manage members</span>
                      <Check className={`h-4 w-4 ${role === "Admin" ? "text-green-500" : "text-muted-foreground"}`} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Delete team</span>
                      <Check className={`h-4 w-4 ${role === "Admin" ? "text-green-500" : "text-muted-foreground"}`} />
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Activity Tab */}
      {activeTab === "activity" && (
        <Card className="border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle>Activity Timeline</CardTitle>
            <CardDescription>Recent activity for this team</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[ 
                { action: "Team created", user: "Admin User", time: "2 hours ago", icon: "T" },
                { action: "Sarah Johnson joined the team", user: "Sarah Johnson", time: "1 day ago", icon: "S" },
                { action: "Michael Chen changed role to Manager", user: "Michael Chen", time: "3 days ago", icon: "M" },
                { action: "New project added", user: "Admin User", time: "1 week ago", icon: "P" },
              ].map((activity, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-medium text-sm">{activity.icon}</span>
                    </div>
                    {index < 3 && <div className="h-full w-0.5 bg-border mt-1" />}
                  </div>
                  <div className="pb-6">
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">{activity.user} · {activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
      

    </div>
  );
};

// Need to import React for the React.Fragment
import React from "react";

export default TeamDetailsPage;