import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Folder, Plus } from 'lucide-react';
import { useWorkspace } from '@/context/workspace-context';

const SidebarWorkspaceList: React.FC = () => {
  const pathname = usePathname();
  const { workspaces, dispatch } = useWorkspace();

  const handleCreateWorkspace = () => {
    // In a real app, this would open a modal or navigate to create page
    const newWorkspace = {
      id: `w_${Date.now()}`,
      name: `Workspace ${workspaces.length + 1}`,
      description: 'New workspace',
      projects: []
    };
    
    dispatch({
      type: 'ADD_WORKSPACE',
      workspace: newWorkspace
    });
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center p-4 border-b">
        <h2 className="text-lg font-semibold">Workspaces</h2>
        <Button variant="outline" size="sm" onClick={handleCreateWorkspace}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2">
        <nav className="space-y-1">
          {workspaces.map((workspace) => {
            const isActive = pathname.includes(`/workspaces/${workspace.id}`);
            
            return (
              <Link 
                key={workspace.id} 
                href={`/workspaces/${workspace.id}`}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' 
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <Folder className="h-5 w-5" />
                <div className="flex-1 truncate">{workspace.name}</div>
                {workspace.projects.length > 0 && (
                  <Badge variant="secondary" className="rounded-full">
                    {workspace.projects.length}
                  </Badge>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default SidebarWorkspaceList;