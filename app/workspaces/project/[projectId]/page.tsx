'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useWorkspace } from '@/context/workspace-context';
import BackButton from '@/components/back-button';
import ProjectPasswordPrompt from '@/components/project-password-prompt';
import WorkspaceNotification from '@/components/workspace-notification';

const ProjectDetailPage: React.FC = () => {
  const router = useRouter();
  const params = useParams();
  const { getCurrentProject, getCurrentWorkspace, dispatch } = useWorkspace();
  
  const [isPasswordPromptOpen, setIsPasswordPromptOpen] = useState(false);
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'error' | 'info'} | null>(null);
  const [isNotificationVisible, setIsNotificationVisible] = useState(false);

  const projectId = params.projectId as string;
  const workspaceId = params.id as string;
  const project = getCurrentProject();
  const workspace = getCurrentWorkspace();

  // Check if project requires password on mount
  useEffect(() => {
    if (project && project.password) {
      setIsPasswordPromptOpen(true);
    }
  }, [project]);

  const handlePasswordVerified = () => {
    setIsPasswordPromptOpen(false);
    setNotification({ message: 'Project unlocked successfully', type: 'success' });
    setIsNotificationVisible(true);
  };

  const handleBack = () => {
    router.push(`/workspaces/${workspaceId}`);
  };

  const closeNotification = () => {
    setIsNotificationVisible(false);
  };

  if (!project) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-2">Project not found</h2>
          <p className="text-muted-foreground">The project you're looking for doesn't exist.</p>
          <button 
            onClick={() => router.push('/workspaces')}
            className="mt-4 text-primary hover:underline"
          >
            Go back to workspaces
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Password Prompt Modal */}
      <ProjectPasswordPrompt
        isOpen={isPasswordPromptOpen}
        onClose={() => setIsPasswordPromptOpen(false)}
        onPasswordVerified={handlePasswordVerified}
        projectId={projectId}
      />

      {/* Notification */}
      {isNotificationVisible && notification && (
        <WorkspaceNotification
          message={notification.message}
          type={notification.type}
          onClose={closeNotification}
        />
      )}

      <BackButton onClick={handleBack} text="Back to workspace" />

      <div className="bg-card rounded-xl shadow p-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              {project.name}
              {project.password && (
                <span className="text-sm bg-muted px-2 py-1 rounded-full">Protected</span>
              )}
            </h1>
            <p className="text-muted-foreground mt-1">{project.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-muted/50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-muted-foreground mb-1">Created</h3>
            <p>{project.createdAt}</p>
          </div>
          <div className="bg-muted/50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-muted-foreground mb-1">Workspace</h3>
            <p>{workspace?.name}</p>
          </div>
          <div className="bg-muted/50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-muted-foreground mb-1">Status</h3>
            <p>Active</p>
          </div>
        </div>

        <div className="border-t pt-6">
          <h2 className="text-xl font-semibold mb-4">Project Details</h2>
          <p className="text-muted-foreground">
            This is a protected project. The content here would normally be visible only after 
            entering the correct password. This area would contain the actual project content, 
            files, discussions, and other resources.
          </p>
          
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-muted/30 p-4 rounded-lg">
              <h3 className="font-medium mb-2">Project Members</h3>
              <p className="text-sm text-muted-foreground">No members added yet</p>
            </div>
            <div className="bg-muted/30 p-4 rounded-lg">
              <h3 className="font-medium mb-2">Last Activity</h3>
              <p className="text-sm text-muted-foreground">Just now</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;