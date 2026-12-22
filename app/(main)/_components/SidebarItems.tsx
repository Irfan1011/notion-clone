"use client";

import { useMutation } from "convex/react";
import { PlusCircle, Search, Trash } from "lucide-react";

import { api } from "@/convex/_generated/api";
import { toast } from "@ui/toast";
import { Popover, PopoverTrigger, PopoverContent } from "@ui/popover";
import SidebarItem from "./SidebarItem";
import DocumentList from "./DocumentList";
import TrashBox from "./TrashBox";

const SidebarItems = () => {
  const createDocument = useMutation(api.documents.create);

  const handleAddDocument = () => {
    const promise = createDocument({ title: "Untitled" });

    toast.promise(promise, {
      loading: "Creating document...",
      success: "New Document Created",
      error: "Error while creating document",
    });
  };

  return (
    <>
      <SidebarItem icon={Search} onHandleAction={() => {}}>
        Search
      </SidebarItem>
      <SidebarItem icon={PlusCircle} onHandleAction={handleAddDocument}>
        Add Document
      </SidebarItem>

      <div className="mt-4">
        <DocumentList />
        <Popover>
          <PopoverTrigger
            nativeButton={false}
            render={
              <div role="button">
                <SidebarItem icon={Trash} className="hover:text-red-500">
                  Recycle Bin
                </SidebarItem>
              </div>
            }
          />
          <PopoverContent side="right">
            <TrashBox />
          </PopoverContent>
        </Popover>
      </div>
    </>
  );
};

export default SidebarItems;
