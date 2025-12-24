import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@/components/ui/command";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

const CommandPalette = ({ isOpen, onClose }: CommandPaletteProps) => {
  const router = useRouter();
  
  const commands = [
    {
      id: 1,
      title: "Go to Teams",
      shortcut: "T",
      action: () => router.push("/admin/teams")
    },
    {
      id: 2,
      title: "Create Team",
      shortcut: "C",
      action: () => {
        router.push("/admin/teams");
        // In a real app, this would open the create team modal
        onClose();
      }
    },
    {
      id: 3,
      title: "Go to Users",
      shortcut: "U",
      action: () => router.push("/admin/users")
    },
    {
      id: 4,
      title: "Go to Dashboard",
      shortcut: "D",
      action: () => router.push("/admin")
    },
    {
      id: 5,
      title: "Search Teams",
      shortcut: "S",
      action: () => {
        // In a real app, this would focus on the search input
        onClose();
      }
    }
  ];

  return (
    <CommandDialog open={isOpen} onOpenChange={onClose}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigation">
          {commands.slice(0, 4).map((cmd) => (
            <CommandItem 
              key={cmd.id} 
              onSelect={() => {
                cmd.action();
                onClose();
              }}
            >
              {cmd.title}
              <CommandShortcut>{cmd.shortcut}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Actions">
          {commands.slice(4).map((cmd) => (
            <CommandItem 
              key={cmd.id} 
              onSelect={() => {
                cmd.action();
                onClose();
              }}
            >
              {cmd.title}
              <CommandShortcut>{cmd.shortcut}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem onSelect={onClose}>
            Close
            <CommandShortcut>ESC</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};

export default CommandPalette;