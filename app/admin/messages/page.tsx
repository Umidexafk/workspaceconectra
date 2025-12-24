"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  MessageSquare, 
  Users, 
  Building2, 
  Pin, 
  Reply, 
  Edit3, 
  Trash2, 
  ThumbsUp, 
  Paperclip, 
  Bold, 
  AtSign, 
  Smile,
  Search,
  Plus,
  ChevronDown
} from "lucide-react";

// Mock data for teams
const mockTeams = [
  { id: 1, name: "Marketing Team", memberCount: 8 },
  { id: 2, name: "Development Team", memberCount: 12 },
  { id: 3, name: "Design Team", memberCount: 5 },
  { id: 4, name: "Sales Team", memberCount: 10 },
];

// Mock data for messages
const mockMessages = [
  {
    id: 1,
    type: "announcement",
    content: "Welcome to the Marketing Team! Please review the onboarding materials in the shared drive.",
    sender: {
      name: "Admin User",
      role: "Admin",
      avatar: "/admin-user-avatar.png"
    },
    timestamp: "2023-10-15T10:30:00Z",
    pinned: true,
    seenBy: {
      count: 7,
      total: 8,
      avatars: ["/avatar1.png", "/avatar2.png", "/avatar3.png", "/avatar4.png", "/avatar5.png"]
    },
    replies: [],
    team: { id: 1, name: "Marketing Team" }
  },
  {
    id: 2,
    type: "message",
    content: "Does anyone know when the next campaign starts?",
    sender: {
      name: "Sarah Johnson",
      role: "Member",
      avatar: "/avatar1.png"
    },
    timestamp: "2023-10-16T09:15:00Z",
    pinned: false,
    replies: [
      {
        id: 1,
        content: "It starts next Monday, October 23rd.",
        sender: {
          name: "Michael Chen",
          avatar: "/avatar2.png"
        },
        timestamp: "2023-10-16T09:20:00Z"
      }
    ],
    team: { id: 1, name: "Marketing Team" }
  },
  {
    id: 3,
    type: "system",
    content: "You were added to the Development Team",
    sender: {
      name: "System",
      role: "System",
      avatar: "/system-avatar.png"
    },
    timestamp: "2023-10-14T14:00:00Z",
    pinned: false,
    replies: [],
    team: { id: 2, name: "Development Team" }
  }
];

const GlobalMessagesPage = () => {
  const [activeTab, setActiveTab] = useState<"announcements" | "messages">("announcements");
  const [activeTeamFilter, setActiveTeamFilter] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [selectedTeam, setSelectedTeam] = useState<number | null>(null);
  
  const filteredMessages = mockMessages.filter(msg => {
    // Filter by type
    if (activeTab === "announcements" && msg.type !== "announcement") {
      return false;
    }
    if (activeTab === "messages" && msg.type === "announcement") {
      return false;
    }
    
    // Filter by team if selected
    if (activeTeamFilter && msg.team.name !== activeTeamFilter) {
      return false;
    }
    
    return true;
  });
  
  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedTeam) return;
    
    // In a real app, this would send the message
    console.log(`Sending message to team ${selectedTeam}: ${newMessage}`);
    setNewMessage("");
  };
  
  const togglePinMessage = (id: number) => {
    // In a real app, this would update the message pin status
    console.log(`Toggling pin for message ${id}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="p-6">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Messages</h1>
        <p className="text-muted-foreground">Team-wide announcements and communications</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Team Selection Panel */}
        <div className="lg:col-span-1">
          <Card className="border-border/50 bg-card/70">
            <CardHeader>
              <CardTitle className="text-base">Teams</CardTitle>
              <CardDescription className="text-xs">Select a team to message</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {mockTeams.map((team) => (
                  <div 
                    key={team.id}
                    className={`flex items-center gap-2.5 p-2.5 rounded-md cursor-pointer text-sm ${
                      selectedTeam === team.id 
                        ? "bg-primary/10 border border-primary" 
                        : "hover:bg-muted/50"
                    }`}
                    onClick={() => setSelectedTeam(team.id)}
                  >
                    <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center">
                      <Building2 className="h-4 w-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate">{team.name}</div>
                      <div className="text-xs text-muted-foreground">{team.memberCount} members</div>
                    </div>
                  </div>
                ))}
              </div>
                            
              <div className="mt-4">
                <Button 
                  variant="outline"
                  className="w-full gap-2 text-sm h-9"
                  onClick={() => alert('New announcement feature would open...')}
                >
                  <Plus className="h-3.5 w-3.5" />
                  New Announcement
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Messages Panel */}
        <div className="lg:col-span-3">
          <Card className="border-border/30 bg-background h-full flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <div>
                <CardTitle className="text-xl">Team Messages</CardTitle>
                <CardDescription className="text-sm">
                  {selectedTeam 
                    ? `Messages for team ${mockTeams.find(t => t.id === selectedTeam)?.name}` 
                    : "Select a team to view messages"}
                </CardDescription>
              </div>
              <div className="flex space-x-1 bg-muted rounded-md p-1">
                <button 
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === "announcements" 
                      ? "bg-background text-foreground shadow-sm" 
                      : "text-muted-foreground hover:bg-muted/80"
                  }`}
                  onClick={() => setActiveTab("announcements")}
                >
                  Announcements
                  {mockMessages.filter(m => m.type === 'announcement').length > 0 && (
                    <span className="ml-2 bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full">
                      {mockMessages.filter(m => m.type === 'announcement').length}
                    </span>
                  )}
                </button>
                <button 
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === "messages" 
                      ? "bg-background text-foreground shadow-sm" 
                      : "text-muted-foreground hover:bg-muted/80"
                  }`}
                  onClick={() => setActiveTab("messages")}
                >
                  Messages
                </button>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              {/* Filter Bar */}
              <div className="flex items-center gap-3 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search announcements & messages..."
                    className="w-full pl-10 pr-4 py-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  <ChevronDown className="h-4 w-4" />
                  Filter
                </Button>
              </div>
              
              {/* Messages List */}
              <div className="flex-1 overflow-y-auto mb-4 space-y-4">
                {filteredMessages.length === 0 ? (
                  <Card className="border-border/70 bg-card/70">
                    <CardContent className="p-12 text-center">
                      <div className="mx-auto h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                        <MessageSquare className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <h3 className="mt-4 text-lg font-medium">No messages yet</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {activeTab === "announcements" 
                          ? "Create your first team announcement" 
                          : "Start the conversation"}
                      </p>
                      <div className="mt-6">
                        <Button size="sm" className="gap-2">
                          <Plus className="h-4 w-4" />
                          {activeTab === "announcements" ? "New Announcement" : "New Message"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {filteredMessages.map((msg) => (
                      <div 
                        key={msg.id} 
                        className={`p-6 rounded-xl border-border shadow-sm group ${
                          msg.type === "announcement" 
                            ? "bg-background border-l-4 border-l-blue-500 shadow-md" 
                            : msg.type === "system"
                              ? "bg-muted/20 border border-border"
                              : "bg-background border border-border"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={msg.sender.avatar} alt={msg.sender.name} />
                            <AvatarFallback>{msg.sender.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-foreground text-sm">{msg.sender.name}</span>
                              {msg.sender.role && (
                                <Badge variant="secondary" className="text-xs">
                                  {msg.sender.role}
                                </Badge>
                              )}
                              {msg.type === "announcement" && (
                                <Badge variant="outline" className="text-xs">
                                  Announcement
                                </Badge>
                              )}
                              {msg.type === "system" && (
                                <Badge variant="outline" className="text-xs">
                                  System
                                </Badge>
                              )}
                              {msg.team && (
                                <Badge variant="outline" className="text-xs">
                                  {msg.team.name}
                                </Badge>
                              )}
                              {msg.pinned && (
                                <span className="text-xs text-muted-foreground flex items-center gap-1 ml-auto">
                                  <Pin className="h-3 w-3" /> Pinned
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              {new Date(msg.timestamp).toLocaleString()}
                            </p>
                            <div className="mt-2 text-foreground text-sm leading-relaxed">
                              {msg.content}
                            </div>
                            
                            {/* Read indicators for announcements */}
                            {msg.type === "announcement" && msg.seenBy && (
                              <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                                <span>Seen by {msg.seenBy.count} of {msg.seenBy.total} members</span>
                                <div className="flex gap-1">
                                  {msg.seenBy.avatars.slice(0, 5).map((avatar, idx) => (
                                    <Avatar key={idx} className="h-4 w-4">
                                      <AvatarImage src={avatar} alt="" />
                                      <AvatarFallback>U{idx+1}</AvatarFallback>
                                    </Avatar>
                                  ))}
                                  {msg.seenBy.count > 5 && (
                                    <span>+{msg.seenBy.count - 5}</span>
                                  )}
                                </div>
                              </div>
                            )}
                            
                            {/* Actions that appear on hover */}
                            <div className="mt-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              {msg.type !== "system" && (
                                <>
                                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground">
                                    <Reply className="h-3.5 w-3.5" />
                                  </Button>
                                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground">
                                    <ThumbsUp className="h-3.5 w-3.5" />
                                  </Button>
                                  {msg.sender.role === "Admin" && (
                                    <>
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                                        onClick={() => togglePinMessage(msg.id)}
                                      >
                                        <Pin className="h-3.5 w-3.5" />
                                      </Button>
                                      <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground">
                                        <Edit3 className="h-3.5 w-3.5" />
                                      </Button>
                                      <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-destructive opacity-60 hover:opacity-100">
                                        <Trash2 className="h-3.5 w-3.5" />
                                      </Button>
                                    </>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        {/* Replies */}
                        {msg.replies && msg.replies.length > 0 && (
                          <div className="mt-4 ml-8 space-y-3">
                            {msg.replies.slice(0, 3).map((reply) => (  // Show max 3 replies
                              <div key={reply.id} className="flex items-start gap-2.5 p-3 bg-muted/20 rounded-lg border border-border/50">
                                <Avatar className="h-5 w-5">
                                  <AvatarImage src={reply.sender.avatar} alt={reply.sender.name} />
                                  <AvatarFallback className="text-xs">{reply.sender.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                  <div className="flex items-center gap-2">
                                    <span className="font-medium text-foreground text-xs">{reply.sender.name}</span>
                                    <span className="text-xs text-muted-foreground">
                                      {new Date(reply.timestamp).toLocaleTimeString()}
                                    </span>
                                  </div>
                                  <p className="text-xs text-foreground mt-1">{reply.content}</p>
                                </div>
                              </div>
                            ))}
                            {msg.replies.length > 3 && (
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="mt-2 text-xs"
                                onClick={() => alert('Showing full thread...')}  // In a real app, this would expand the thread
                              >
                                View {msg.replies.length - 3} more replies
                              </Button>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Message Composer */}
              {selectedTeam && (
                <Card className="border-border/70 bg-card/70 sticky bottom-0 mt-auto shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-end gap-2">
                      <div className="flex-1 relative">
                        <textarea 
                          placeholder="Write an announcement or message to this team..." 
                          className="w-full min-h-[60px] max-h-32 p-3 border border-input rounded-lg resize-none focus:outline-none focus:ring-1 focus:ring-primary"
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          onKeyDown={handleKeyDown}
                        />
                        <div className="flex justify-between items-center mt-2">
                          <div className="flex gap-1">
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <Bold className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <AtSign className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <Smile className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <Paperclip className="h-4 w-4" />
                            </Button>
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-8 text-xs"
                            onClick={() => alert('Draft with AI feature would open...')}
                          >
                            Draft with AI
                          </Button>
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        className="h-9"
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim() || !selectedTeam}
                      >
                        Send
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default GlobalMessagesPage;