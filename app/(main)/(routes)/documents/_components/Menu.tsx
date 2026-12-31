"use client";

import { useMutation } from "convex/react";
import { useUser } from "@clerk/nextjs";
import { MoreVerticalIcon, Trash } from "lucide-react";

import type { Id } from "@/convex/_generated/dataModel";
import { api } from "@/convex/_generated/api";
import { toast } from "@ui/toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@ui/dropdown-menu";
import { Skeleton } from "@ui/skeleton";

type MenuProps = {
  documentId: Id<"documents">;
};

const Menu = ({ documentId }: MenuProps) => {
  const { user } = useUser();
  const archived = useMutation(api.documents.archived);

  const handleArchived = () => {
    const promise = archived({ id: documentId });

    toast.promise(promise, {
      loading: "Moving to trash...",
      success: "Document moved to trash",
      error: "Error while archived document",
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <div
            role="button"
            className="p-1 cursor-pointer hover:bg-neutral-300/50 dark:hover:bg-neutral-600/50"
          >
            <MoreVerticalIcon className="w-4 h-4 text-muted-foreground" />
          </div>
        }
        nativeButton={false}
      />
      <DropdownMenuContent className="w-60" align="start" side="right">
        <DropdownMenuItem className="cursor-pointer" onClick={handleArchived}>
          <Trash className="w-4 h-4" />
          Delete
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <div className="text-xs p-2 text-muted-foreground">
          Last edited by: {user?.fullName}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default Menu;

Menu.Skeleton = () => {
  return <Skeleton className="h-8 w-8 rounded-md" />;
};
