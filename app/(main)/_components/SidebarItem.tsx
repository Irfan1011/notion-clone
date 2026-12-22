"use client";

import { ReactNode } from "react";
import { useMutation } from "convex/react";
import { useUser } from "@clerk/nextjs";
import {
  ChevronDown,
  ChevronRight,
  MoreVerticalIcon,
  PlusIcon,
  Trash,
  type LucideIcon,
} from "lucide-react";

import type { Id } from "@/convex/_generated/dataModel";
import { api } from "@/convex/_generated/api";
import { cn } from "cn";
import { Button } from "@ui/button";
import { Skeleton } from "@ui/skeleton";
import { toast } from "@ui/toast";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@ui/dropdown-menu";

type SidebarItemProps = {
  children: ReactNode;
  className?: string;
  icon: LucideIcon;
  id?: Id<"documents">;
  documentIcon?: string;
  isActive?: boolean;
  isExpanded?: boolean;
  onHandleAction?: () => void;
  onHandleExpand?: () => void;
};

const SidebarItem = ({
  children,
  className,
  icon: Icon,
  id,
  documentIcon,
  isActive,
  isExpanded,
  onHandleAction,
  onHandleExpand,
}: SidebarItemProps) => {
  const { user } = useUser();
  const create = useMutation(api.documents.create);
  const archived = useMutation(api.documents.archived);

  const ChevronIcon = isExpanded ? ChevronDown : ChevronRight;

  const handleExpanded = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
  ) => {
    event.stopPropagation();

    onHandleExpand?.();
  };

  const handleCreateChildDocument = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
  ) => {
    event.stopPropagation();

    const promise = create({ title: "Untitled", parentDocument: id });

    toast.promise(promise, {
      loading: "Creating document...",
      success: "New Document Created",
      error: "Error while creating document",
    });
  };

  const handleArchived = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
  ) => {
    event.stopPropagation();

    if (!id) return;
    const promise = archived({ id });

    toast.promise(promise, {
      loading: "Moving to trash...",
      success: "Document moved to trash",
      error: "Error while archived document",
    });
  };

  return (
    <Button
      variant="ghost"
      className={cn(
        `group w-full h-8 px-4 justify-start rounded-none capitalize text-muted-foreground/50 cursor-pointer hover:bg-primary/5`,
        isActive && "bg-primary/5 text-primary",
        className,
      )}
      onClick={onHandleAction}
    >
      {id && (
        <div
          role="button"
          onClick={handleExpanded}
          className="h-full rounded-sm place-content-center hover:bg-neutral-300 dark:bg-transparent dark:hover:bg-neutral-600/50"
        >
          <ChevronIcon />
        </div>
      )}
      {documentIcon ? <div>{documentIcon}</div> : <Icon />} {children}
      {id && (
        <>
          <div
            role="button"
            onClick={handleCreateChildDocument}
            className="opacity-0 group-hover:opacity-100 p-1 ml-auto hover:bg-neutral-300/50 dark:hover:bg-neutral-600/50"
          >
            <PlusIcon className="w-4 h-4 text-muted-foreground" />
          </div>
          <div>
            <DropdownMenu>
              <DropdownMenuTrigger
                onClick={(e) => e.stopPropagation()}
                render={
                  <div
                    role="button"
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-neutral-300/50 dark:hover:bg-neutral-600/50"
                  >
                    <MoreVerticalIcon className="w-4 h-4 text-muted-foreground" />
                  </div>
                }
                nativeButton={false}
              />
              <DropdownMenuContent className="w-60" align="start" side="right">
                <DropdownMenuItem
                  className="cursor-pointer"
                  onClick={handleArchived}
                >
                  <Trash className="w-4 h-4" />
                  Delete
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <div className="text-xs p-2 text-muted-foreground">
                  Last edited by: {user?.fullName}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </>
      )}
    </Button>
  );
};

export default SidebarItem;

SidebarItem.Skeleton = ({ level }: { level?: number }) => {
  return (
    <div className={cn("flex gap-4", level && `pl-[${level * 12 + 28}px]`)}>
      <Skeleton className="w-4 h-4" />
      <Skeleton className="w-[30%] h-4" />
    </div>
  );
};
