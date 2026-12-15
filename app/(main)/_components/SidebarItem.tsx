"use client";

import { ReactNode } from "react";
import { ChevronDown, ChevronRight, type LucideIcon } from "lucide-react";

import type { Id } from "@/convex/_generated/dataModel";
import { cn } from "cn";
import { Button } from "@ui/button";
import { Skeleton } from "@ui/skeleton";

type SidebarItemProps = {
  children: ReactNode;
  icon: LucideIcon;
  id?: Id<"documents">;
  documentIcon?: string;
  isActive?: boolean;
  isExpanded?: boolean;
  onHandleAction: () => void;
  onHandleExpand?: () => void;
};

const SidebarItem = ({
  children,
  icon: Icon,
  id,
  documentIcon,
  isActive,
  isExpanded,
  onHandleAction,
  onHandleExpand,
}: SidebarItemProps) => {
  const ChevronIcon = isExpanded ? ChevronDown : ChevronRight;

  const handleExpanded = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
  ) => {
    event.stopPropagation();

    onHandleExpand?.();
  };

  return (
    <Button
      variant="ghost"
      className={cn(
        `w-full h-8 px-4 justify-start rounded-none capitalize text-muted-foreground/50 cursor-pointer hover:bg-primary/5`,
        isActive && "bg-primary/5 text-primary",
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
