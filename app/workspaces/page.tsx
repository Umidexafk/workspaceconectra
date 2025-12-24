'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useWorkspace } from '@/context/workspace-context';
import SidebarWorkspaceList from '@/components/sidebar-workspace-list';
import WorkspaceNotification from '@/components/workspace-notification';
import CreateProjectModal from '@/components/create-project-modal';
import ProjectCard from '@/components/project-card';
import WorkspaceHeader from '@/components/workspace-header';

const WorkspacesPage: React.FC = () => {
  const router = useRouter();
  const params = useParams();
  const { 
    workspaces, 
    currentWorkspaceId, 
    showCreateProjectModal, 
    dispatch,
    getCurrentWorkspace
  } = useWorkspace();
  
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'error' | 'info'} | null>(null);
  const [isNotificationVisible, setIsNotificationVisible] = useState(false);

  const currentWorkspace = getCurrentWorkspace();
  const workspaceId = params.id as string;

  // If no workspace is selected and we have workspaces, redirect to the first one
  React.useEffect(() => {
    if (!workspaceId && workspaces.length > 0 && !currentWorkspaceId) {
      router.push(`/workspaces/${workspaces[0].id}`);
    }
  }, [workspaceId, workspaces, currentWorkspaceId, router]);

  const handleCreateProject = () => {
    if (workspaceId) {
      dispatch({ type: 'TOGGLE_CREATE_PROJECT_MODAL', show: true });
    } else {
      setNotification({ message: 'Please select a workspace first', type: 'error' });
      setIsNotificationVisible(true);
    }
  };

  const handleOpenProject = (projectId: string) => {
    // Check if project has password
    const project = currentWorkspace?.projects.find(p => p.id === projectId);
    if (project?.password) {
      // In a real app, we would open the password prompt here
      // For now, we'll navigate directly to the project page
      router.push(`/workspaces/${workspaceId}/project/${projectId}`);
    } else {
      router.push(`/workspaces/${workspaceId}/project/${projectId}`);
    }
  };

  const handleSettings = (projectId: string) => {
    // Handle project settings (rename, delete, etc.)
    setNotification({ message: `Project settings for ${projectId}`, type: 'info' });
    setIsNotificationVisible(true);
  };

  const handleCopyLink = (projectId: string) => {
    const link = `${window.location.origin}/workspaces/${workspaceId}/project/${projectId}`;
    navigator.clipboard.writeText(link);
    setNotification({ message: 'Link copied to clipboard', type: 'success' });
    setIsNotificationVisible(true);
  };

  const closeNotification = () => {
    setIsNotificationVisible(false);
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="hidden w-64 border-r bg-muted/40 lg:block">
        <SidebarWorkspaceList />
      </aside>

      {/* Mobile sidebar (collapsible) */}
      <div className="lg:hidden fixed inset-y-0 left-0 z-50 w-64 transform bg-background border-r lg:translate-x-0 -translate-x-full">
        <SidebarWorkspaceList />
      </div>

      {/* Main content */}
      <main className="flex-1 overflow-auto p-6">
        {currentWorkspace ? (
          <>
            <WorkspaceHeader 
              workspaceName={currentWorkspace.name} 
              onCreateProject={handleCreateProject} 
            />
            
            {currentWorkspace.projects.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentWorkspace.projects.map(project => (
                  <ProjectCard
                    key={project.id}
                    id={project.id}
                    name={project.name}
                    description={project.description}
                    createdAt={project.createdAt}
                    hasPassword={!!project.password}
                    onOpen={handleOpenProject}
                    onSettings={handleSettings}
                    onCopyLink={handleCopyLink}
                  />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center p-12 text-center">
                  <h3 className="text-lg font-medium mb-2">No projects yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Create your first project in this workspace
                  </p>
                  <Button onClick={handleCreateProject}>
                    Create your first project
                  </Button>
                </CardContent>
              </Card>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-2xl font-bold mb-2">Select a workspace</h2>
            <p className="text-muted-foreground mb-6">
              Select or create a workspace on the left.
            </p>
          </div>
        )}

        {/* Create Project Modal */}
        {workspaceId && (
          <CreateProjectModal
            isOpen={showCreateProjectModal}
            onClose={() => dispatch({ type: 'TOGGLE_CREATE_PROJECT_MODAL', show: false })}
            workspaceId={workspaceId}
          />
        )}

        {/* Notification */}
        {isNotificationVisible && notification && (
          <WorkspaceNotification
            message={notification.message}
            type={notification.type}
            onClose={closeNotification}
          />
        )}
      </main>
    </div>
  );
};

export default WorkspacesPage;