"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Search, 
  Filter, 
  Plus, 
  Users, 
  Download,
  ChevronDown,
  X
} from "lucide-react";
import CreateEditTeamModal from "@/components/ui/create-edit-team-modal";
import CommandPalette from "@/components/ui/command-palette";
import ContextMenu from "@/components/ui/context-menu";

// Mock data for teams
const mockTeams = [
  {
    id: 1,
    name: "Marketing Team",
    description: "Handles all marketing campaigns and promotions",
    members: 8,
    avatars: ["/avatar1.png", "/avatar2.png", "/avatar3.png", "/avatar4.png"],
    status: "Active",
    color: "bg-blue-500"
  },
  {
    id: 2,
    name: "Development Team",
    description: "Frontend and backend development team",
    members: 12,
    avatars: ["/avatar5.png", "/avatar6.png", "/avatar7.png"],
    status: "Active",
    color: "bg-green-500"
  },
  {
    id: 3,
    name: "Design Team",
    description: "UI/UX and product design",
    members: 5,
    avatars: ["/avatar8.png", "/avatar9.png"],
    status: "Archived",
    color: "bg-purple-500"
  },
  {
    id: 4,
    name: "Sales Team",
    description: "Handles customer acquisition and sales",
    members: 10,
    avatars: ["/avatar10.png", "/avatar11.png", "/avatar12.png", "/avatar13.png", "/avatar14.png"],
    status: "Active",
    color: "bg-orange-500"
  },
];

const TeamsPage = () => {
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingTeam, setEditingTeam] = useState<any>(null);

  const filteredTeams = mockTeams.filter(team => {
    const matchesSearch = team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      team.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSearch;
  });

  const toggleFilter = (filter: string) => {
    if (activeFilters.includes(filter)) {
      setActiveFilters(activeFilters.filter(f => f !== filter));
    } else {
      setActiveFilters([...activeFilters, filter]);
    }
  };

  const handleCreateTeam = () => {
    setEditingTeam(null);
    setShowCreateModal(true);
  };

  const handleEditTeam = (team: any) => {
    setEditingTeam(team);
    setShowCreateModal(true);
  };

  const handleViewTeam = (teamId: number) => {
    // In a real app, this would navigate to the team details page
    window.location.href = `/admin/teams/${teamId}`;
  };

  const [showCommandPalette, setShowCommandPalette] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Open command palette with Ctrl/Cmd + K
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setShowCommandPalette(true);
      }
      
      // Close command palette with Escape
      if (e.key === 'Escape') {
        setShowCommandPalette(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="p-6">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Teams</h1>
            <p className="text-muted-foreground">Manage your organization's teams</p>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-2"
            onClick={() => setShowCommandPalette(true)}
          >
            <Search className="h-4 w-4" />
            <span>Command Palette</span>
            <kbd className="ml-2 hidden sm:block rounded bg-muted px-2 py-0.5 text-xs">⌘K</kbd>
          </Button>
        </div>
      </div>

      {/* Top Controls */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search teams..."
              className="pl-10 w-full sm:w-64"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Filter Button */}
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={() => setShowFilter(!showFilter)}
            >
              <Filter className="h-4 w-4" />
              Filter
              {activeFilters.length > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 flex items-center justify-center">
                  {activeFilters.length}
                </Badge>
              )}
              <ChevronDown className="h-4 w-4" />
            </Button>
            
            {showFilter && (
              <div className="absolute top-full mt-1 z-10 w-48 bg-card border border-border rounded-md shadow-lg p-2">
                <div className="flex items-center justify-between py-2 px-3 hover:bg-muted rounded cursor-pointer"
                  onClick={() => toggleFilter("active")}>
                  <span>Active</span>
                  {activeFilters.includes("active") && <X className="h-4 w-4" />}
                </div>
                <div className="flex items-center justify-between py-2 px-3 hover:bg-muted rounded cursor-pointer"
                  onClick={() => toggleFilter("archived")}>
                  <span>Archived</span>
                  {activeFilters.includes("archived") && <X className="h-4 w-4" />}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
          <Button size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            Create Team
          </Button>
        </div>
      </div>

      {/* View Toggle */}
      <div className="flex justify-end mb-4">
        <div className="inline-flex rounded-md bg-muted p-1">
          <button
            className={`px-3 py-1 rounded-md text-sm font-medium ${
              viewMode === "cards" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setViewMode("cards")}
          >
            Cards
          </button>
          <button
            className={`px-3 py-1 rounded-md text-sm font-medium ${
              viewMode === "table" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setViewMode("table")}
          >
            Table
          </button>
        </div>
      </div>

      {/* Teams List */}
      {viewMode === "cards" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeams.map((team) => (
            <Card key={team.id} className="border-border/50 bg-card/50 hover:shadow-md transition-shadow group">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex items-start gap-3">
                    <div className={`h-10 w-10 rounded-full ${team.color} flex items-center justify-center`}>
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{team.name}</CardTitle>
                      <CardDescription className="mt-1 text-sm">
                        {team.description}
                      </CardDescription>
                    </div>
                  </div>
                  <ContextMenu
                    onView={() => handleViewTeam(team.id)}
                    onEdit={() => handleEditTeam(team)}
                    onArchive={() => {}}
                    onDelete={() => {}}
                  />
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {team.avatars.slice(0, 5).map((avatar, idx) => (
                        <Avatar key={idx} className="h-8 w-8 border-2 border-background">
                          <AvatarImage src={avatar} alt={`Member ${idx + 1}`} />
                          <AvatarFallback>{`U${idx + 1}`}</AvatarFallback>
                        </Avatar>
                      ))}
                      {team.members > 5 && (
                        <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs border-2 border-background">
                          +{team.members - 5}
                        </div>
                      )}
                    </div>
                    <span className="text-sm text-muted-foreground">{team.members} members</span>
                  </div>
                  <Badge variant={team.status === "Active" ? "default" : "secondary"}>
                    {team.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-border/50 bg-card/50">
          <CardContent className="p-0">
            <table className="w-full">
              <thead className="border-b border-border">
                <tr>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Team</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Members</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Status</th>
                  <th className="py-3 px-4 text-right text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredTeams.map((team) => (
                  <tr key={team.id} className="hover:bg-muted/50 group">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className={`h-10 w-10 rounded-full ${team.color} flex items-center justify-center`}>
                          <Users className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{team.name}</div>
                          <div className="text-sm text-muted-foreground">{team.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {team.avatars.slice(0, 5).map((avatar, idx) => (
                            <Avatar key={idx} className="h-8 w-8 border-2 border-background">
                              <AvatarImage src={avatar} alt={`Member ${idx + 1}`} />
                              <AvatarFallback>{`U${idx + 1}`}</AvatarFallback>
                            </Avatar>
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">{team.members} members</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant={team.status === "Active" ? "default" : "secondary"}>
                        {team.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <ContextMenu
                        onView={() => handleViewTeam(team.id)}
                        onEdit={() => handleEditTeam(team)}
                        onArchive={() => {}}
                        onDelete={() => {}}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {filteredTeams.length === 0 && (
        <Card className="border-border/50 bg-card/50">
          <CardContent className="p-12 text-center">
            <div className="mx-auto h-16 w-16 rounded-full bg-muted flex items-center justify-center">
              <Users className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-lg font-medium">No teams found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Get started by creating a new team.
            </p>
            <div className="mt-6">
              <Button size="sm" className="gap-2" onClick={handleCreateTeam}>
                <Plus className="h-4 w-4" />
                Create Team
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
      
      {/* Create/Edit Team Modal */}
      <CreateEditTeamModal 
        isOpen={showCreateModal} 
        onClose={() => {
          setShowCreateModal(false);
          setEditingTeam(null);
        }}
        team={editingTeam}
      />
      
      {/* Command Palette */}
      <CommandPalette 
        isOpen={showCommandPalette} 
        onClose={() => setShowCommandPalette(false)} 
      />
    </div>
  );
};

export default TeamsPage;
