import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Lock } from 'lucide-react';
import { useWorkspace } from '@/context/workspace-context';

interface ProjectPasswordPromptProps {
  isOpen: boolean;
  onClose: () => void;
  onPasswordVerified: () => void;
  projectId: string;
}

const ProjectPasswordPrompt: React.FC<ProjectPasswordPromptProps> = ({ 
  isOpen, 
  onClose, 
  onPasswordVerified,
  projectId
}) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { getWorkspaceProjects, getCurrentWorkspace } = useWorkspace();

  useEffect(() => {
    if (!isOpen) {
      setPassword('');
      setError('');
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Find the project in the current workspace
    const currentWorkspace = getCurrentWorkspace();
    if (!currentWorkspace) {
      setError('Workspace not found');
      return;
    }
    
    const project = currentWorkspace.projects.find(p => p.id === projectId);
    if (!project) {
      setError('Project not found');
      return;
    }
    
    // Mock password validation - in a real app, this would be an API call
    if (password === project.password) {
      onPasswordVerified();
      onClose();
    } else {
      setError('Incorrect password. Please try again.');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5" />
            Enter project password
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Input
              type="password"
              placeholder="Enter project password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full"
              autoFocus
            />
            {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              Submit
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectPasswordPrompt;