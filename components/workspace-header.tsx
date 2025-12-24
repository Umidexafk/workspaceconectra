import React from 'react';
import { Button } from '@/components/ui/button';

interface WorkspaceHeaderProps {
  workspaceName: string;
  onCreateProject: () => void;
}

const WorkspaceHeader: React.FC<WorkspaceHeaderProps> = ({ 
  workspaceName, 
  onCreateProject 
}) => {
  return (
    <div className="flex justify-between items-center mb-6">
      <div>
        <h1 className="text-2xl font-bold">{workspaceName}</h1>
        <p className="text-sm text-muted-foreground">Manage your projects in this workspace</p>
      </div>
      <Button onClick={onCreateProject}>
        Create project
      </Button>
    </div>
  );
};

export default WorkspaceHeader;