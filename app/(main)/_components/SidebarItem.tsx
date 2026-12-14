"use client";

import { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { Button } from "@ui/button";

type SidebarItemProps = {
  children: ReactNode;
  icon: LucideIcon;
  onHandleAction: () => void;
};

const SidebarItem = ({
  children,
  onHandleAction,
  icon: Icon,
}: SidebarItemProps) => {
  return (
    <Button
      variant="ghost"
      className="w-full h-8 px-4 justify-start rounded-none capitalize text-muted-foreground cursor-pointer hover:bg-primary/5 ${className}"
      onClick={onHandleAction}
    >
      <Icon /> {children}
    </Button>
  );
};

export default SidebarItem;
