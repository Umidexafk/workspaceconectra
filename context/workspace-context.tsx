'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';

// Types
interface Project {
  id: string;
  name: string;
  description: string;
  password: string;
  createdAt: string;
}

interface Workspace {
  id: string;
  name: string;
  description?: string;
  projects: Project[];
}

interface WorkspaceState {
  workspaces: Workspace[];
  currentWorkspaceId: string | null;
  currentProjectId: string | null;
  showCreateProjectModal: boolean;
  showPasswordPrompt: boolean;
  passwordPromptProjectId: string | null;
}

type WorkspaceAction =
  | { type: 'SET_WORKSPACES'; workspaces: Workspace[] }
  | { type: 'SET_CURRENT_WORKSPACE'; workspaceId: string | null }
  | { type: 'SET_CURRENT_PROJECT'; projectId: string | null }
  | { type: 'TOGGLE_CREATE_PROJECT_MODAL'; show: boolean }
  | { type: 'TOGGLE_PASSWORD_PROMPT'; show: boolean; projectId?: string | null }
  | { type: 'ADD_WORKSPACE'; workspace: Workspace }
  | { type: 'ADD_PROJECT'; workspaceId: string; project: Project }
  | { type: 'REMOVE_PROJECT'; workspaceId: string; projectId: string };

// Initial state
const initialState: WorkspaceState = {
  workspaces: [
    {
      id: 'w1',
      name: 'Workspace',
      description: 'General workspace',
      projects: [
        {
          id: 'p1',
          name: 'Project Alpha',
          description: 'Initial project',
          password: 'workspace123',
          createdAt: 'Dec 24, 2025'
        }
      ]
    }
  ],
  currentWorkspaceId: null,
  currentProjectId: null,
  showCreateProjectModal: false,
  showPasswordPrompt: false,
  passwordPromptProjectId: null,
};

// Reducer
const workspaceReducer = (state: WorkspaceState, action: WorkspaceAction): WorkspaceState => {
  switch (action.type) {
    case 'SET_WORKSPACES':
      return { ...state, workspaces: action.workspaces };
    case 'SET_CURRENT_WORKSPACE':
      return { ...state, currentWorkspaceId: action.workspaceId };
    case 'SET_CURRENT_PROJECT':
      return { ...state, currentProjectId: action.projectId };
    case 'TOGGLE_CREATE_PROJECT_MODAL':
      return { ...state, showCreateProjectModal: action.show };
    case 'TOGGLE_PASSWORD_PROMPT':
      return {
        ...state,
        showPasswordPrompt: action.show,
        passwordPromptProjectId: action.show ? action.projectId || null : null
      };
    case 'ADD_WORKSPACE':
      return { ...state, workspaces: [...state.workspaces, action.workspace] };
    case 'ADD_PROJECT':
      return {
        ...state,
        workspaces: state.workspaces.map(ws => 
          ws.id === action.workspaceId 
            ? { ...ws, projects: [...ws.projects, action.project] } 
            : ws
        )
      };
    case 'REMOVE_PROJECT':
      return {
        ...state,
        workspaces: state.workspaces.map(ws => 
          ws.id === action.workspaceId 
            ? { ...ws, projects: ws.projects.filter(p => p.id !== action.projectId) } 
            : ws
        )
      };
    default:
      return state;
  }
};

// Context
interface WorkspaceContextType extends WorkspaceState {
  dispatch: React.Dispatch<WorkspaceAction>;
  getCurrentWorkspace: () => Workspace | undefined;
  getCurrentProject: () => Project | undefined;
  getWorkspaceProjects: (workspaceId: string) => Project[];
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

// Provider
export const WorkspaceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(workspaceReducer, initialState);

  const getCurrentWorkspace = (): Workspace | undefined => {
    return state.workspaces.find(ws => ws.id === state.currentWorkspaceId);
  };

  const getCurrentProject = (): Project | undefined => {
    if (!state.currentWorkspaceId || !state.currentProjectId) return undefined;
    const workspace = getCurrentWorkspace();
    return workspace?.projects.find(p => p.id === state.currentProjectId);
  };

  const getWorkspaceProjects = (workspaceId: string): Project[] => {
    const workspace = state.workspaces.find(ws => ws.id === workspaceId);
    return workspace ? workspace.projects : [];
  };

  return (
    <WorkspaceContext.Provider
      value={{
        ...state,
        dispatch,
        getCurrentWorkspace,
        getCurrentProject,
        getWorkspaceProjects,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};

// Hook
export const useWorkspace = (): WorkspaceContextType => {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return context;
};