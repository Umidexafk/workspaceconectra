import React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';

interface BackButtonProps {
  onClick?: () => void;
  text?: string;
}

const BackButton: React.FC<BackButtonProps> = ({ onClick, text = 'Back to workspace' }) => {
  const router = useRouter();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      router.back();
    }
  };

  return (
    <Button 
      variant="outline" 
      onClick={handleClick}
      className="flex items-center gap-2 mb-6"
    >
      <ChevronLeft className="h-4 w-4" />
      <span>{text}</span>
    </Button>
  );
};

export default BackButton;