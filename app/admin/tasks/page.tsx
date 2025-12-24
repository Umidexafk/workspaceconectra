"use client";

import { useState, memo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  CheckCircle2, 
  Circle, 
  Edit3, 
  Trash2, 
  Flag, 
  Calendar, 
  User, 
  Filter,
  Plus,
  Search,
  ChevronDown,
  Clock,
  AlertCircle,
  Check
} from "lucide-react";

// Mock data for users
const mockUsers = [
  { id: 1, name: "Admin User", role: "Admin", avatar: "/admin-user-avatar.png" },
  { id: 2, name: "Sarah Johnson", role: "Member", avatar: "/avatar1.png" },
  { id: 3, name: "Michael Chen", role: "Manager", avatar: "/avatar2.png" },
  { id: 4, name: "Emma Wilson", role: "Member", avatar: "/avatar3.png" },
  { id: 5, name: "David Kim", role: "Member", avatar: "/avatar4.png" },
];

// Mock data for tasks
const mockTasks = [
  {
    id: 1,
    title: "Design new landing page",
    description: "Create a modern landing page for the new product launch",
    assignees: [mockUsers[1], mockUsers[2]],
    dueDate: "2023-10-20T10:00:00Z",
    priority: "high",
    status: "in-progress",
    pinned: true,
    createdAt: "2023-10-15T09:00:00Z",
    assignedBy: mockUsers[0]
  },
  {
    id: 2,
    title: "Fix login authentication bug",
    description: "Users are experiencing issues with login authentication",
    assignees: [mockUsers[3]],
    dueDate: "2023-10-18T15:00:00Z",
    priority: "high",
    status: "todo",
    pinned: false,
    createdAt: "2023-10-16T14:00:00Z",
    assignedBy: mockUsers[0]
  },
  {
    id: 3,
    title: "Update documentation",
    description: "Update API documentation for the new features",
    assignees: [mockUsers[4]],
    dueDate: "2023-10-25T12:00:00Z",
    priority: "medium",
    status: "done",
    pinned: false,
    createdAt: "2023-10-14T11:00:00Z",
    assignedBy: mockUsers[0]
  },
  {
    id: 4,
    title: "Prepare Q4 report",
    description: "Compile quarterly performance report for stakeholders",
    assignees: [mockUsers[2]],
    dueDate: "2023-10-17T09:00:00Z",
    priority: "high",
    status: "todo",
    pinned: false,
    createdAt: "2023-10-13T16:00:00Z",
    assignedBy: mockUsers[0]
  },
  {
    id: 5,
    title: "Team meeting preparation",
    description: "Prepare agenda and materials for weekly team meeting",
    assignees: [mockUsers[1]],
    dueDate: "2023-10-19T08:00:00Z",
    priority: "low",
    status: "in-progress",
    pinned: false,
    createdAt: "2023-10-15T10:30:00Z",
    assignedBy: mockUsers[0]
  }
];

// Task categories
const taskCategories = [
  { id: "all", name: "All Tasks", count: mockTasks.length },
  { id: "my", name: "My Tasks", count: mockTasks.filter(t => t.assignees.some(a => a.id === 2)).length },
  { id: "assigned", name: "Assigned by Me", count: mockTasks.filter(t => t.assignedBy.id === 1).length },
  { id: "overdue", name: "Overdue", count: mockTasks.filter(t => new Date(t.dueDate) < new Date()).length },
  { id: "completed", name: "Completed", count: mockTasks.filter(t => t.status === "done").length },
  { id: "high-priority", name: "High Priority", count: mockTasks.filter(t => t.priority === "high").length },
];

interface TaskItemProps {
  task: typeof mockTasks[0];
  handleToggleTaskStatus: (id: number) => void;
}

const TaskItem = memo<TaskItemProps>(({ task, handleToggleTaskStatus }) => {
  const isOverdue = new Date(task.dueDate) < new Date();
  const isToday = new Date(task.dueDate).toDateString() === new Date().toDateString();
  
  return (
    <div 
      className={`p-6 rounded-xl border-border shadow-sm group ${
        task.status === "done" 
          ? "bg-muted/20 border border-border" 
          : "bg-background border border-border"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 pt-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
            onClick={() => handleToggleTaskStatus(task.id)}
          >
            {task.status === "done" ? (
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            ) : (
              <Circle className="h-4 w-4" />
            )}
          </Button>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground text-sm">{task.title}</span>
                {task.pinned && (
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Flag className="h-3 w-3 text-yellow-500" /> Pinned
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {task.description}
              </p>
            </div>
            
            <div className="flex-shrink-0 flex items-center gap-1">
              <Badge 
                variant="outline" 
                className={`text-xs ${
                  task.priority === 'high' ? 'border-red-500 text-red-500' :
                  task.priority === 'medium' ? 'border-yellow-500 text-yellow-500' :
                  'border-blue-500 text-blue-500'
                }`}
              >
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </Badge>
            </div>
          </div>
          
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {task.assignees.slice(0, 3).map((assignee, idx) => (
                  <Avatar key={idx} className="h-6 w-6 border border-background">
                    <AvatarImage src={assignee.avatar} alt={assignee.name} />
                    <AvatarFallback className="text-xs">{assignee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                ))}
                {task.assignees.length > 3 && (
                  <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-xs border border-background">
                    +{task.assignees.length - 3}
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-1 text-xs">
                <Calendar className={`h-3.5 w-3.5 ${
                  isOverdue ? 'text-red-500' : 
                  isToday ? 'text-yellow-500' : 
                  'text-blue-500'
                }`} />
                <span className={`${
                  isOverdue ? 'text-red-500' : 
                  isToday ? 'text-yellow-500' : 
                  'text-foreground'
                }`}>
                  {new Date(task.dueDate).toLocaleDateString()}
                </span>
              </div>
              
              <Badge 
                variant={task.status === 'done' ? 'secondary' : 
                        task.status === 'in-progress' ? 'default' : 
                        'outline'}
                className="text-xs"
              >
                {task.status === 'todo' ? 'To Do' : 
                 task.status === 'in-progress' ? 'In Progress' : 
                 'Done'}
              </Badge>
            </div>
            
            {/* Actions that appear on hover */}
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                onClick={() => alert('Edit task')}
              >
                <Edit3 className="h-3.5 w-3.5" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                onClick={() => alert('Change priority')}
              >
                <Flag className="h-3.5 w-3.5" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-7 w-7 p-0 text-destructive opacity-60 hover:opacity-100"
                onClick={() => alert('Delete task')}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

const TasksPage = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<string | null>(null);
  const [sort, setSort] = useState<string>("due-date");
  const [showNewTaskModal, setShowNewTaskModal] = useState(false);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    assignee: "",
    dueDate: "",
    priority: "medium",
    status: "todo"
  });
  
  const [optimisticTasks, setOptimisticTasks] = useState(mockTasks);
  
  // Filter tasks based on active category
  const filteredTasks = optimisticTasks.filter(task => {
    // Filter by category
    if (activeCategory === "my") {
      return task.assignees.some(a => a.id === 2); // Assuming current user is ID 2
    }
    if (activeCategory === "assigned") {
      return task.assignedBy.id === 1; // Assuming admin user is ID 1
    }
    if (activeCategory === "overdue") {
      return new Date(task.dueDate) < new Date();
    }
    if (activeCategory === "completed") {
      return task.status === "done";
    }
    if (activeCategory === "high-priority") {
      return task.priority === "high";
    }
    return true;
  }).filter(task => {
    // Filter by search query
    return task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
           task.description.toLowerCase().includes(searchQuery.toLowerCase());
  }).sort((a, b) => {
    // Sort by selected criteria
    if (sort === "due-date") {
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    } else if (sort === "priority") {
      const priorityOrder: Record<string, number> = { high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    } else if (sort === "recent") {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    return 0;
  });

  const handleCreateTask = () => {
    // In a real app, this would create the task
    console.log("Creating task:", newTask);
    setShowNewTaskModal(false);
    setNewTask({
      title: "",
      description: "",
      assignee: "",
      dueDate: "",
      priority: "medium",
      status: "todo"
    });
  };

  const handleToggleTaskStatus = (id: number) => {
    // Prevent multiple clicks during update
    setOptimisticTasks(prev => 
      prev.map(task => 
        task.id === id 
          ? { ...task, status: task.status === 'done' ? 'todo' : 'done' } 
          : task
      )
    );
    
    // Simulate API call with potential for error
    setTimeout(() => {
      // In a real app, this would update the task status via API
      console.log(`Toggled task ${id} status`);
      
      // If API fails, rollback to original state
      // For demo purposes, we'll just keep the optimistic update
    }, 500);
  };

  return (
    <div className="p-6">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Tasks</h1>
        <p className="text-muted-foreground">Manage and track team tasks</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Task Categories Panel */}
        <div className="lg:col-span-1">
          <Card className="border-border/50 bg-card/70">
            <CardHeader>
              <CardTitle className="text-base">Task Categories</CardTitle>
              <CardDescription className="text-xs">Filter your tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {taskCategories.map((category) => (
                  <div 
                    key={category.id}
                    className={`flex items-center justify-between gap-2.5 p-2.5 rounded-md cursor-pointer text-sm ${
                      activeCategory === category.id 
                        ? "bg-primary/10 border border-primary" 
                        : "hover:bg-muted/50"
                    }`}
                    onClick={() => setActiveCategory(category.id)}
                  >
                    <div className="flex items-center gap-2">
                      {category.id === "all" && <CheckCircle2 className="h-4 w-4" />}
                      {category.id === "my" && <User className="h-4 w-4" />}
                      {category.id === "assigned" && <Flag className="h-4 w-4" />}
                      {category.id === "overdue" && <AlertCircle className="h-4 w-4" />}
                      {category.id === "completed" && <Check className="h-4 w-4" />}
                      {category.id === "high-priority" && <Flag className="h-4 w-4" />}
                      <span>{category.name}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Badge variant="outline" className="text-xs">
                        {category.count}
                      </Badge>
                      {category.id === "overdue" && mockTasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== "done").length > 0 && (
                        <span className="h-2 w-2 rounded-full bg-destructive" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-4">
                <Button 
                  variant="outline"
                  className="w-full gap-2 text-sm h-9"
                  onClick={() => setShowNewTaskModal(true)}
                >
                  <Plus className="h-3.5 w-3.5" />
                  New Task
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tasks List Panel */}
        <div className="lg:col-span-3">
          <Card className="border-border/30 bg-background h-full flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <div>
                <CardTitle className="text-xl">Task List</CardTitle>
                <CardDescription className="text-sm">
                  {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'} found
                </CardDescription>
              </div>
              <Button 
                size="sm" 
                className="h-9"
                onClick={() => setShowNewTaskModal(true)}
              >
                <Plus className="h-4 w-4 mr-2" />
                New Task
              </Button>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              {/* Top Controls */}
              <div className="flex items-center gap-3 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search tasks..."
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
              
              {/* Tasks List */}
              <div className="flex-1 overflow-y-auto mb-4 space-y-4">
                {filteredTasks.length === 0 ? (
                  <Card className="border-border/70 bg-card/70">
                    <CardContent className="p-12 text-center">
                      <div className="mx-auto h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                        <CheckCircle2 className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <h3 className="mt-4 text-lg font-medium">No tasks found</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Create your first task to get started
                      </p>
                      <div className="mt-6">
                        <Button size="sm" className="gap-2" onClick={() => setShowNewTaskModal(true)}>
                          <Plus className="h-4 w-4" />
                          New Task
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {filteredTasks.sort((a, b) => {
                      // Pinned tasks first
                      if (a.pinned && !b.pinned) return -1;
                      if (!a.pinned && b.pinned) return 1;
                      return 0;
                    }).map((task) => (
                      <TaskItem 
                        key={task.id} 
                        task={task} 
                        handleToggleTaskStatus={handleToggleTaskStatus} 
                      />
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* New Task Modal */}
      {showNewTaskModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-lg">Create New Task</CardTitle>
              <CardDescription>Add details for the new task</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground">Task Title *</label>
                  <input
                    type="text"
                    className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="Enter task title"
                    value={newTask.title}
                    onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium text-foreground">Description</label>
                  <textarea
                    className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary min-h-[80px]"
                    placeholder="Enter task description"
                    value={newTask.description}
                    onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium text-foreground">Assign To</label>
                  <select
                    className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    value={newTask.assignee}
                    onChange={(e) => setNewTask({...newTask, assignee: e.target.value})}
                  >
                    <option value="">Select a user</option>
                    {mockUsers.map(user => (
                      <option key={user.id} value={user.id}>{user.name}</option>
                    ))}
                  </select>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">Due Date</label>
                    <input
                      type="date"
                      className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      value={newTask.dueDate}
                      onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-foreground">Priority</label>
                    <select
                      className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      value={newTask.priority}
                      onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-foreground">Status</label>
                  <select
                    className="w-full mt-1 p-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    value={newTask.status}
                    onChange={(e) => setNewTask({...newTask, status: e.target.value})}
                  >
                    <option value="todo">To Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="done">Done</option>
                  </select>
                </div>
                
                <div className="flex justify-end gap-2 pt-2">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowNewTaskModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleCreateTask}
                    disabled={!newTask.title.trim()}
                  >
                    Create Task
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default TasksPage;