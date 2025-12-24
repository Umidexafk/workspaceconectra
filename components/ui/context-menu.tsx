import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Eye, Pencil, Archive, Trash2 } from "lucide-react";

interface ContextMenuProps {
  onEdit: () => void;
  onView: () => void;
  onArchive: () => void;
  onDelete: () => void;
}

const ContextMenu = ({ onEdit, onView, onArchive, onDelete }: ContextMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      menuRef.current && 
      !menuRef.current.contains(event.target as Node) && 
      buttonRef.current &&
      !buttonRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <Button 
        variant="ghost" 
        size="icon" 
        className="h-8 w-8 cursor-pointer"
        onClick={toggleMenu}
        ref={buttonRef}
      >
        <span className="sr-only">Open menu</span>
        <div className="h-5 w-5 flex flex-col justify-center items-center">
          <span className="h-0.5 w-4 bg-foreground block mb-0.5"></span>
          <span className="h-0.5 w-4 bg-foreground block mb-0.5"></span>
          <span className="h-0.5 w-4 bg-foreground block"></span>
        </div>
      </Button>
      
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-md shadow-lg py-1 z-50">
          <button 
            className="w-full text-left px-4 py-2 text-sm hover:bg-muted flex items-center gap-2"
            onClick={() => {
              onView();
              setIsOpen(false);
            }}
          >
            <Eye className="h-4 w-4" />
            View
          </button>
          <button 
            className="w-full text-left px-4 py-2 text-sm hover:bg-muted flex items-center gap-2"
            onClick={() => {
              onEdit();
              setIsOpen(false);
            }}
          >
            <Pencil className="h-4 w-4" />
            Edit
          </button>
          <button 
            className="w-full text-left px-4 py-2 text-sm hover:bg-muted flex items-center gap-2 text-destructive"
            onClick={() => {
              onArchive();
              setIsOpen(false);
            }}
          >
            <Archive className="h-4 w-4" />
            Archive
          </button>
          <button 
            className="w-full text-left px-4 py-2 text-sm hover:bg-muted flex items-center gap-2 text-destructive"
            onClick={() => {
              onDelete();
              setIsOpen(false);
            }}
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default ContextMenu;