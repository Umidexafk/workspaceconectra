import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Lock, Settings, Link, ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  hasPassword: boolean;
  onOpen: (id: string) => void;
  onSettings: (id: string) => void;
  onCopyLink: (id: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  id,
  name,
  description,
  createdAt,
  hasPassword,
  onOpen,
  onSettings,
  onCopyLink
}) => {
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-md">
      <CardContent className="pt-6">
        <div className="flex justify-between items-start">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-lg truncate">{name}</h3>
              {hasPassword && <Lock className="h-4 w-4 text-muted-foreground" />}
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{description}</p>
            <p className="text-xs text-muted-foreground">{createdAt}</p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between p-4 pt-0">
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => onOpen(id)}>
            Open
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => onCopyLink(id)}
            className="p-2"
            aria-label="Copy link"
          >
            <Link className="h-4 w-4" />
          </Button>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => onSettings(id)}
          className="p-2"
          aria-label="Settings"
        >
          <Settings className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProjectCard;