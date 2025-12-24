"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  FileText,
  Folder,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Eye,
  Edit3,
  Copy,
  Trash2,
  Plus,
  Search,
  ChevronDown,
  ChevronRight,
  User,
  Globe,
  MessageSquare,
  Paperclip,
  Settings,
  Filter,
  MoreHorizontal
} from "lucide-react";

// Mock data for content
const mockCollections = [
  { id: 1, name: "Articles", count: 12, icon: FileText },
  { id: 2, name: "Announcements", count: 5, icon: AlertCircle },
  { id: 3, name: "Knowledge Base", count: 24, icon: FileText },
  { id: 4, name: "Templates", count: 8, icon: FileText },
  { id: 5, name: "Pages", count: 15, icon: FileText },
  { id: 6, name: "Snippets", count: 18, icon: FileText },
  { id: 7, name: "Media Library", count: 142, icon: FileText },
];

const mockFolders = [
  { id: 1, name: "Blog Posts", expanded: true, children: [
    { id: 11, name: "Tech", expanded: false, children: [] },
    { id: 12, name: "Marketing", expanded: false, children: [] }
  ]},
  { id: 2, name: "Documentation", expanded: false, children: [] },
  { id: 3, name: "Legal", expanded: false, children: [] },
];

const mockContentItems = [
  {
    id: 1,
    title: "Getting Started with Conectra",
    type: "Knowledge Base",
    status: "published",
    author: { name: "Admin User", avatar: "/admin-user-avatar.png" },
    lastEditor: { name: "Sarah Johnson", avatar: "/avatar1.png" },
    lastUpdated: "2023-10-15T10:30:00Z",
    scheduledAt: null,
    excerpt: "Learn how to set up and use Conectra for team collaboration...",
    hasTranslations: true,
    commentCount: 3,
    attachmentCount: 2
  },
  {
    id: 2,
    title: "New Feature Release: Task Management",
    type: "Announcement",
    status: "scheduled",
    author: { name: "Admin User", avatar: "/admin-user-avatar.png" },
    lastEditor: { name: "Michael Chen", avatar: "/avatar2.png" },
    lastUpdated: "2023-10-14T14:20:00Z",
    scheduledAt: "2023-10-20T09:00:00Z",
    excerpt: "We're excited to announce our new task management feature...",
    hasTranslations: false,
    commentCount: 0,
    attachmentCount: 1
  },
  {
    id: 3,
    title: "Best Practices for Team Communication",
    type: "Article",
    status: "draft",
    author: { name: "Emma Wilson", avatar: "/avatar3.png" },
    lastEditor: { name: "Emma Wilson", avatar: "/avatar3.png" },
    lastUpdated: "2023-10-13T16:45:00Z",
    scheduledAt: null,
    excerpt: "Tips and tricks for effective team communication...",
    hasTranslations: false,
    commentCount: 5,
    attachmentCount: 0
  },
  {
    id: 4,
    title: "Privacy Policy Update",
    type: "Page",
    status: "in-review",
    author: { name: "David Kim", avatar: "/avatar4.png" },
    lastEditor: { name: "David Kim", avatar: "/avatar4.png" },
    lastUpdated: "2023-10-12T11:30:00Z",
    scheduledAt: null,
    excerpt: "Important changes to our privacy policy effective January 1st...",
    hasTranslations: true,
    commentCount: 2,
    attachmentCount: 0
  },
  {
    id: 5,
    title: "Onboarding Checklist Template",
    type: "Template",
    status: "published",
    author: { name: "Admin User", avatar: "/admin-user-avatar.png" },
    lastEditor: { name: "Admin User", avatar: "/admin-user-avatar.png" },
    lastUpdated: "2023-10-11T09:15:00Z",
    scheduledAt: null,
    excerpt: "A template to help new team members get up to speed quickly...",
    hasTranslations: false,
    commentCount: 1,
    attachmentCount: 3
  }
];

const mockFilters = [
  { id: "drafts", name: "Drafts", count: 1 },
  { id: "scheduled", name: "Scheduled", count: 1 },
  { id: "published", name: "Published", count: 2 },
  { id: "needs-review", name: "Needs Review", count: 1 },
  { id: "archived", name: "Archived", count: 0 },
];

const ContentPage = () => {
  const [activeCollection, setActiveCollection] = useState<number | null>(1);
  const [selectedContent, setSelectedContent] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [expandedFolders, setExpandedFolders] = useState<number[]>([1]);
  const [activeTab, setActiveTab] = useState<"edit" | "preview" | "activity" | "seo">("edit");
  
  // State for content editor
  const [contentTitle, setContentTitle] = useState("");
  const [contentBody, setContentBody] = useState("");
  const [contentStatus, setContentStatus] = useState("draft");
  const [contentType, setContentType] = useState("Article");
  
  // Autosave state
  const [isAutosaving, setIsAutosaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  const toggleFolder = (folderId: number) => {
    if (expandedFolders.includes(folderId)) {
      setExpandedFolders(expandedFolders.filter(id => id !== folderId));
    } else {
      setExpandedFolders([...expandedFolders, folderId]);
    }
  };

  const toggleFilter = (filterId: string) => {
    if (activeFilter === filterId) {
      setActiveFilter(null);
    } else {
      setActiveFilter(filterId);
    }
  };
  
  // Effect to load content when selectedContent changes
  useEffect(() => {
    if (selectedContent) {
      const contentItem = mockContentItems.find(item => item.id === selectedContent);
      if (contentItem) {
        setContentTitle(contentItem.title);
        setContentType(contentItem.type);
        setContentStatus(contentItem.status);
        setContentBody(contentItem.excerpt); // In a real app, this would be the full content
      }
    } else {
      // Reset form when no content is selected
      setContentTitle("");
      setContentType("Article");
      setContentStatus("draft");
      setContentBody("");
      setLastSaved(null);
    }
  }, [selectedContent]);
  
  // Autosave effect
  useEffect(() => {
    if (!selectedContent || !contentTitle) return;
    
    setIsAutosaving(true);
    
    // Simulate API call to save content
    const timer = setTimeout(() => {
      // In a real app, this would make an API call to save the content
      console.log('Autosaving content:', { id: selectedContent, title: contentTitle, status: contentStatus });
      setLastSaved(new Date());
      setIsAutosaving(false);
    }, 2000); // 2 second delay for autosave
    
    return () => clearTimeout(timer);
  }, [contentTitle, contentBody, contentStatus, selectedContent]);

  const filteredContent = mockContentItems.filter(item => {
    if (activeFilter === "drafts") return item.status === "draft";
    if (activeFilter === "scheduled") return item.status === "scheduled";
    if (activeFilter === "published") return item.status === "published";
    if (activeFilter === "needs-review") return item.status === "in-review";
    if (activeFilter === "archived") return item.status === "archived";
    return true;
  }).filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedContentItem = mockContentItems.find(item => item.id === selectedContent);

  return (
    <div className="p-6">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Content</h1>
        <p className="text-muted-foreground">Create, manage, and publish content</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column - Collections & Folders */}
        <div className="lg:col-span-3">
          <Card className="border-border/50 bg-card/70 mb-6">
            <CardHeader>
              <CardTitle className="text-base">Collections</CardTitle>
              <CardDescription className="text-xs">Content types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {mockCollections.map((collection) => {
                  const IconComponent = collection.icon;
                  return (
                    <div 
                      key={collection.id}
                      className={`flex items-center justify-between gap-2.5 p-2.5 rounded-md cursor-pointer text-sm ${
                        activeCollection === collection.id 
                          ? "bg-primary/10 border border-primary" 
                          : "hover:bg-muted/50"
                      }`}
                      onClick={() => setActiveCollection(collection.id)}
                    >
                      <div className="flex items-center gap-2">
                        <IconComponent className="h-4 w-4" />
                        <span>{collection.name}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {collection.count}
                      </Badge>
                    </div>
                  );
                })}
              </div>
              
              <div className="mt-4">
                <Button 
                  variant="outline"
                  className="w-full gap-2 text-sm h-9"
                >
                  <Plus className="h-3.5 w-3.5" />
                  New Content
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/70 mb-6">
            <CardHeader>
              <CardTitle className="text-base">Folders</CardTitle>
              <CardDescription className="text-xs">Organize content</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {mockFolders.map((folder) => (
                  <div key={folder.id}>
                    <div 
                      className={`flex items-center justify-between gap-2.5 p-2.5 rounded-md cursor-pointer text-sm ${
                        expandedFolders.includes(folder.id) 
                          ? "bg-primary/10 border border-primary" 
                          : "hover:bg-muted/50"
                      }`}
                      onClick={() => toggleFolder(folder.id)}
                    >
                      <div className="flex items-center gap-2">
                        {expandedFolders.includes(folder.id) ? 
                          <ChevronDown className="h-4 w-4" /> : 
                          <ChevronRight className="h-4 w-4" />
                        }
                        <Folder className="h-4 w-4" />
                        <span>{folder.name}</span>
                      </div>
                    </div>
                    
                    {expandedFolders.includes(folder.id) && folder.children.length > 0 && (
                      <div className="ml-6 mt-1 space-y-1">
                        {folder.children.map((child) => (
                          <div 
                            key={child.id}
                            className="flex items-center gap-2.5 p-2.5 rounded-md cursor-pointer text-sm hover:bg-muted/50"
                          >
                            <div className="flex items-center gap-2">
                              <Folder className="h-3.5 w-3.5" />
                              <span>{child.name}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/70">
            <CardHeader>
              <CardTitle className="text-base">Quick Filters</CardTitle>
              <CardDescription className="text-xs">Filter content</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {mockFilters.map((filter) => (
                  <div 
                    key={filter.id}
                    className={`flex items-center justify-between p-2 rounded-md cursor-pointer text-sm ${
                      activeFilter === filter.id 
                        ? "bg-primary/10 border border-primary" 
                        : "hover:bg-muted/50"
                    }`}
                    onClick={() => toggleFilter(filter.id)}
                  >
                    <span>{filter.name}</span>
                    <Badge variant="outline" className="text-xs">
                      {filter.count}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Middle Column - Content List */}
        <div className="lg:col-span-5">
          <Card className="border-border/30 bg-background h-full flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <div>
                <CardTitle className="text-xl">Content List</CardTitle>
                <CardDescription className="text-sm">
                  {filteredContent.length} items found
                </CardDescription>
              </div>
              <Button 
                size="sm" 
                className="h-9"
              >
                <Plus className="h-4 w-4 mr-2" />
                New Content
              </Button>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              {/* Top Controls */}
              <div className="flex items-center gap-3 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search content..."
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
              
              {/* Content List */}
              <div className="flex-1 overflow-y-auto mb-4 space-y-4">
                {filteredContent.length === 0 ? (
                  <Card className="border-border/70 bg-card/70">
                    <CardContent className="p-12 text-center">
                      <div className="mx-auto h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                        <FileText className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <h3 className="mt-4 text-lg font-medium">No content found</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Create your first content item to get started
                      </p>
                      <div className="mt-6">
                        <Button size="sm" className="gap-2">
                          <Plus className="h-4 w-4" />
                          New Content
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {filteredContent.map((item) => (
                      <div 
                        key={item.id} 
                        className={`p-6 rounded-xl border-border shadow-sm group ${
                          selectedContent === item.id 
                            ? "bg-primary/5 border-primary shadow-md" 
                            : "bg-background border border-border"
                        }`}
                        onClick={() => setSelectedContent(item.id)}
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 pt-1">
                            <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                              <FileText className="h-5 w-5 text-muted-foreground" />
                            </div>
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold text-foreground text-sm">{item.title}</span>
                                  <Badge variant="outline" className="text-xs">
                                    {item.type}
                                  </Badge>
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">
                                  {item.excerpt}
                                </p>
                              </div>
                              
                              <div className="flex-shrink-0 flex items-center gap-1">
                                <Badge 
                                  variant={item.status === 'published' ? 'default' : 
                                         item.status === 'scheduled' ? 'secondary' : 
                                         item.status === 'in-review' ? 'outline' : 
                                         'destructive'}
                                  className={`text-xs ${
                                    item.status === 'published' ? 'bg-green-500/20 text-green-500' :
                                    item.status === 'scheduled' ? 'bg-blue-500/20 text-blue-500' :
                                    item.status === 'in-review' ? 'bg-yellow-500/20 text-yellow-500' :
                                    'bg-gray-500/20 text-gray-500'
                                  }`}
                                >
                                  {item.status === 'published' ? 'Published' : 
                                   item.status === 'scheduled' ? 'Scheduled' : 
                                   item.status === 'in-review' ? 'In Review' : 
                                   'Draft'}
                                </Badge>
                              </div>
                            </div>
                            
                            <div className="mt-3 flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="flex -space-x-1">
                                  <Avatar className="h-6 w-6 border border-background">
                                    <AvatarImage src={item.author.avatar} alt={item.author.name} />
                                    <AvatarFallback className="text-xs">{item.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                  </Avatar>
                                  <Avatar className="h-6 w-6 border border-background">
                                    <AvatarImage src={item.lastEditor.avatar} alt={item.lastEditor.name} />
                                    <AvatarFallback className="text-xs">{item.lastEditor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                  </Avatar>
                                </div>
                                
                                <div className="flex items-center gap-1 text-xs">
                                  <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                                  <span className="text-muted-foreground">
                                    {new Date(item.lastUpdated).toLocaleDateString()}
                                  </span>
                                </div>
                                
                                {item.scheduledAt && (
                                  <div className="flex items-center gap-1 text-xs">
                                    <Calendar className="h-3.5 w-3.5 text-blue-500" />
                                    <span className="text-blue-500">
                                      {new Date(item.scheduledAt).toLocaleDateString()}
                                    </span>
                                  </div>
                                )}
                              </div>
                              
                              {/* Badges for translations, comments, attachments */}
                              <div className="flex items-center gap-2">
                                {item.hasTranslations && (
                                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Globe className="h-3.5 w-3.5" />
                                    <span>EN/ES</span>
                                  </div>
                                )}
                                {item.commentCount > 0 && (
                                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <MessageSquare className="h-3.5 w-3.5" />
                                    <span>{item.commentCount}</span>
                                  </div>
                                )}
                                {item.attachmentCount > 0 && (
                                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Paperclip className="h-3.5 w-3.5" />
                                    <span>{item.attachmentCount}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          {/* Actions that appear on hover */}
                          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                              onClick={(e) => {
                                e.stopPropagation();
                                alert('Edit content');
                              }}
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                              onClick={(e) => {
                                e.stopPropagation();
                                alert('Duplicate content');
                              }}
                            >
                              <Copy className="h-3.5 w-3.5" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                              onClick={(e) => {
                                e.stopPropagation();
                                alert('Preview content');
                              }}
                            >
                              <Eye className="h-3.5 w-3.5" />
                            </Button>
                            <div className="relative">
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  alert('More options');
                                }}
                              >
                                <MoreHorizontal className="h-3.5 w-3.5" />
                              </Button>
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
        </div>

        {/* Right Column - Editor & Side Panel */}
        <div className="lg:col-span-4">
          {selectedContentItem ? (
            <Card className="border-border/30 bg-background h-full flex flex-col">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="text-xl">{selectedContentItem.title}</CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    Preview
                  </Button>
                  <Button size="sm">
                    Publish
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                {/* Tab Navigation */}
                <div className="flex space-x-1 bg-muted rounded-md p-1 mb-4">
                  <button 
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      activeTab === "edit" 
                        ? "bg-background text-foreground shadow-sm" 
                        : "text-muted-foreground hover:bg-muted/80"
                    }`}
                    onClick={() => setActiveTab("edit")}
                  >
                    Edit
                  </button>
                  <button 
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      activeTab === "preview" 
                        ? "bg-background text-foreground shadow-sm" 
                        : "text-muted-foreground hover:bg-muted/80"
                    }`}
                    onClick={() => setActiveTab("preview")}
                  >
                    Preview
                  </button>
                  <button 
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      activeTab === "activity" 
                        ? "bg-background text-foreground shadow-sm" 
                        : "text-muted-foreground hover:bg-muted/80"
                    }`}
                    onClick={() => setActiveTab("activity")}
                  >
                    Activity
                  </button>
                  <button 
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      activeTab === "seo" 
                        ? "bg-background text-foreground shadow-sm" 
                        : "text-muted-foreground hover:bg-muted/80"
                    }`}
                    onClick={() => setActiveTab("seo")}
                  >
                    SEO
                  </button>
                </div>
                
                {/* Tab Content */}
                <div className="flex-1 overflow-y-auto">
                  {activeTab === "edit" && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-foreground">Title</label>
                        <input
                          type="text"
                          className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                          value={contentTitle}
                          onChange={(e) => setContentTitle(e.target.value)}
                        />
                      </div>
                                      
                      <div>
                        <label className="text-sm font-medium text-foreground">Content Type</label>
                        <select
                          className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                          value={contentType}
                          onChange={(e) => setContentType(e.target.value)}
                        >
                          <option value="Article">Article</option>
                          <option value="Announcement">Announcement</option>
                          <option value="Knowledge Base">Knowledge Base</option>
                          <option value="Template">Template</option>
                          <option value="Page">Page</option>
                        </select>
                      </div>
                                      
                      <div>
                        <label className="text-sm font-medium text-foreground">Status</label>
                        <select
                          className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                          value={contentStatus}
                          onChange={(e) => setContentStatus(e.target.value)}
                        >
                          <option value="draft">Draft</option>
                          <option value="in-review">In Review</option>
                          <option value="scheduled">Scheduled</option>
                          <option value="published">Published</option>
                          <option value="archived">Archived</option>
                        </select>
                      </div>
                                      
                      <div>
                        <label className="text-sm font-medium text-foreground">Content Body</label>
                        <div className="mt-1 min-h-[200px] border border-input rounded-lg bg-background p-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary">
                          <textarea
                            className="w-full h-40 resize-none bg-transparent outline-none"
                            value={contentBody}
                            onChange={(e) => setContentBody(e.target.value)}
                            placeholder="Start writing your content here..."
                          />
                        </div>
                      </div>
                                      
                      {/* Autosave indicator */}
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        {isAutosaving && (
                          <>
                            <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                            <span>Saving...</span>
                          </>
                        )}
                        {lastSaved && !isAutosaving && (
                          <span>Last saved: {lastSaved.toLocaleTimeString()}</span>
                        )}
                      </div>
                    </div>
                  )}
                  
                  {activeTab === "preview" && (
                    <div className="space-y-4">
                      <div className="bg-muted/30 rounded-lg p-4">
                        <h2 className="text-xl font-bold mb-2">{selectedContentItem.title}</h2>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                          <span>By {selectedContentItem.author.name}</span>
                          <span>•</span>
                          <span>{new Date(selectedContentItem.lastUpdated).toLocaleDateString()}</span>
                        </div>
                        <div className="prose prose-invert max-w-none">
                          <p>This is a preview of the content. In a real implementation, this would show the rendered content exactly as it would appear to users.</p>
                          <p>It would include all formatting, images, and other content elements.</p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {activeTab === "activity" && (
                    <div className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-start gap-3 p-3 bg-muted/20 rounded-lg">
                          <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                            <User className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">Admin User created this content</p>
                            <p className="text-xs text-muted-foreground">2 days ago</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-3 p-3 bg-muted/20 rounded-lg">
                          <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                            <Edit3 className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">Sarah Johnson updated the content</p>
                            <p className="text-xs text-muted-foreground">1 day ago</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-3 p-3 bg-muted/20 rounded-lg">
                          <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                            <CheckCircle2 className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">Content scheduled for publishing</p>
                            <p className="text-xs text-muted-foreground">{selectedContentItem.scheduledAt ? new Date(selectedContentItem.scheduledAt).toLocaleString() : 'Not scheduled'}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {activeTab === "seo" && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-foreground">SEO Title</label>
                        <input
                          type="text"
                          className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                          placeholder="Enter SEO title..."
                        />
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium text-foreground">Meta Description</label>
                        <textarea
                          className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary min-h-[80px]"
                          placeholder="Enter meta description..."
                        />
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium text-foreground">URL Slug</label>
                        <input
                          type="text"
                          className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                          placeholder="enter-url-slug"
                        />
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium text-foreground">Canonical URL</label>
                        <input
                          type="text"
                          className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                          placeholder="https://example.com/page"
                        />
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
                  <FileText className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium mb-2">No Content Selected</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Select a content item from the list to view and edit it
                </p>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Content
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContentPage;