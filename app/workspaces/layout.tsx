'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { useWorkspace } from '@/context/workspace-context';

const WorkspaceLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const params = useParams();
  const { dispatch } = useWorkspace();

  // Set current workspace based on URL parameter
  React.useEffect(() => {
    if (params.id) {
      dispatch({ type: 'SET_CURRENT_WORKSPACE', workspaceId: params.id as string });
    }
  }, [params.id, dispatch]);

  return <div>{children}</div>;
};

export default WorkspaceLayout;