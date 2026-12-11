"use client";

import { ComponentRef, useEffect, useRef, useState } from "react";
import { ChevronsLeft, MenuIcon } from "lucide-react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

import { cn } from "@/lib/utils";
import { useIsMobile } from "@hooks/useIsMobile";
import UserItem from "./UserItem";

const Sidebar = () => {
  const isResizingRef = useRef(false);
  const sidebarRef = useRef<ComponentRef<"aside">>(null);
  const navbarRef = useRef<ComponentRef<"nav">>(null);
  const [defaultWidth, setDefaultWidth] = useState(() => {
    const init = localStorage.getItem("sidebarWidth");
    return init !== null ? Number(init) : 240;
  });
  const [isResseting, setIsResetting] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const isMobile = useIsMobile();

  const documents = useQuery(api.documents.get);

  useEffect(() => {
    isMobile ? collapse() : resetWidth();
  }, [isMobile]);

  useEffect(() => {
    localStorage.setItem("sidebarWidth", `${defaultWidth}`);

    if (defaultWidth <= 0 && navbarRef.current)
      navbarRef.current.style.setProperty("display", "block");
  }, [defaultWidth]);

  const handleMouseDown = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
  ) => {
    event.preventDefault();
    event.stopPropagation();

    isResizingRef.current = true;
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleMouseUp = () => {
    isResizingRef.current = false;

    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
  };

  const handleMouseMove = (event: MouseEvent) => {
    if (!isResizingRef.current) return;

    const maxWidth = 480;
    const minWidth = 240;
    let newWidth = event.clientX;

    if (newWidth < minWidth) {
      newWidth = minWidth;
      setDefaultWidth(minWidth);
    }
    if (newWidth > maxWidth) {
      newWidth = maxWidth;
      setDefaultWidth(maxWidth);
    }

    if (sidebarRef.current && navbarRef.current) setDefaultWidth(newWidth);
  };

  const resetWidth = () => {
    if (!sidebarRef.current || !navbarRef.current) return;

    setIsResetting(true);
    sidebarRef.current.style.setProperty("display", "block");
    navbarRef.current.style.setProperty("display", "none");
    setDefaultWidth(240);
    setIsResetting(false);
  };

  const collapse = () => {
    if (!sidebarRef.current || !navbarRef.current) return;

    setIsCollapsed(true);
    navbarRef.current.style.setProperty("display", "block");
    setDefaultWidth(0);
    setIsCollapsed(false);
  };

  return (
    <>
      <aside
        ref={sidebarRef}
        className={cn(
          "group/sidebar h-full bg-secondary overflow-auto flex flex-col relative",
          (isResseting || isCollapsed) &&
            "transition-all ease-in-out duration-300",
        )}
        style={{ width: `${defaultWidth}px` }}
      >
        <div
          role="button"
          onClick={collapse}
          className="rounded-md p-1 bg-primary/10 opacity-0 group-hover/sidebar:opacity-100 transition cursor-pointer absolute top-2 right-2"
        >
          <ChevronsLeft />
        </div>
        <UserItem />
        <div className="mt-4">
          {documents && documents.map((d) => <p key={d._id}>{d.title}</p>)}
        </div>
        <div
          className="w-1 h-full bg-primary/10 opacity-0 group-hover/sidebar:opacity-100 transition cursor-ew-resize absolute top-0 right-0"
          onMouseDown={handleMouseDown}
          onClick={resetWidth}
        ></div>
      </aside>
      <nav
        ref={navbarRef}
        onClick={resetWidth}
        className={cn(
          "hidden w-fit h-fit mt-2 p-2 rounded-md cursor-pointer absolute top-2 left-2 hover:bg-primary/10",
        )}
      >
        <MenuIcon />
      </nav>
    </>
  );
};

export default Sidebar;
