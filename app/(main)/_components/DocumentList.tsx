"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useQuery } from "convex/react";
import { FileIcon } from "lucide-react";

import { Id } from "@/convex/_generated/dataModel";
import { api } from "@/convex/_generated/api";
import { cn } from "cn";
import SidebarItem from "./SidebarItem";

type DocumentListProps = {
  parentId?: Id<"documents">;
  level?: number;
};

const DocumentList = ({ parentId, level = 0 }: DocumentListProps) => {
  const params = useParams();
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState<Record<string, boolean>>({});
  const documents = useQuery(api.documents.get, { parentId });

  const handleExpand = (documentId: string) => {
    setIsExpanded((prev) => ({
      ...prev,
      [documentId]: !prev[documentId],
    }));
  };

  const handelRedirect = (documentId: string) => {
    router.push(`/documents/${documentId}`);
  };

  if (!documents) {
    return (
      <>
        <SidebarItem.Skeleton level={level} />
        {level === 0 && (
          <>
            <SidebarItem.Skeleton level={level} />
            <SidebarItem.Skeleton level={level} />
          </>
        )}
      </>
    );
  }

  return (
    <>
      {level > 0 && (
        <p
          className={cn(
            "hidden text-sm font-medium text-muted-foreground",
            isExpanded && "last:block",
          )}
          style={{ paddingLeft: `${level + 40}px` }}
        >
          No Pages Inside
        </p>
      )}
      {documents.map((document) => (
        <div
          key={document._id}
          style={{ paddingLeft: `${level > 0 ? level + 12 : 0}px` }}
        >
          <SidebarItem
            id={document._id}
            documentIcon={document.icon}
            isExpanded={isExpanded[document._id]}
            isActive={params.documentId === document._id}
            icon={FileIcon}
            onHandleAction={() => handelRedirect(document._id)}
            onHandleExpand={() => handleExpand(document._id)}
          >
            {document.title}
          </SidebarItem>
          {isExpanded[document._id] && (
            <DocumentList parentId={document._id} level={level + 1} />
          )}
        </div>
      ))}
    </>
  );
};

export default DocumentList;
