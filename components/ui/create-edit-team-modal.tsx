import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { Plus, X } from "lucide-react";

interface CreateEditTeamModalProps {
  isOpen: boolean;
  onClose: () => void;
  team?: {
    id?: number;
    name?: string;
    description?: string;
    visibility?: "Public" | "Private";
  };
}

const CreateEditTeamModal = ({ isOpen, onClose, team }: CreateEditTeamModalProps) => {
  const [name, setName] = useState(team?.name || "");
  const [description, setDescription] = useState(team?.description || "");
  const [visibility, setVisibility] = useState<"Public" | "Private">(team?.visibility || "Private");
  const [color, setColor] = useState("#3B82F6"); // Default blue color
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isFormValid = name.trim().length > 0;

  const handleSubmit = () => {
    if (!isFormValid) return;
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      onClose();
    }, 1000);
  };

  const colors = [
    { name: "Blue", value: "#3B82F6" },
    { name: "Green", value: "#10B981" },
    { name: "Purple", value: "#8B5CF6" },
    { name: "Orange", value: "#F59E0B" },
    { name: "Red", value: "#EF4444" },
    { name: "Pink", value: "#EC4899" },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{team?.id ? "Edit Team" : "Create Team"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">Team Name</Label>
            <Input
              id="name"
              placeholder="Enter team name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {!name.trim() && (
              <p className="text-sm text-destructive">Team name is required</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Enter team description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>
          
          <div className="space-y-2">
            <Label>Visibility</Label>
            <RadioGroup value={visibility} onValueChange={(v) => setVisibility(v as "Public" | "Private")}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Public" id="public" />
                <Label htmlFor="public">Public</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Private" id="private" />
                <Label htmlFor="private">Private</Label>
              </div>
            </RadioGroup>
          </div>
          
          <div className="space-y-2">
            <Label>Team Color</Label>
            <div className="flex flex-wrap gap-2">
              {colors.map((c) => (
                <button
                  key={c.value}
                  className={`h-8 w-8 rounded-full ${color === c.value ? "ring-2 ring-offset-2 ring-primary" : ""}`}
                  style={{ backgroundColor: c.value }}
                  onClick={() => setColor(c.value)}
                  aria-label={c.name}
                />
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>Live Preview</Label>
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <div 
                className="h-10 w-10 rounded-full flex items-center justify-center" 
                style={{ backgroundColor: color }}
              >
                <span className="text-white font-medium">T</span>
              </div>
              <div>
                <div className="font-medium">{name || "Team Name"}</div>
                <div className="text-sm text-muted-foreground">
                  {description || "Team description"}
                </div>
              </div>
            </div>
          </div>
        </div>
        <DialogFooter className="sm:justify-start">
          <Button
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit} 
            disabled={!isFormValid || isSubmitting}
          >
            {isSubmitting ? "Saving..." : (team?.id ? "Update" : "Create")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateEditTeamModal;