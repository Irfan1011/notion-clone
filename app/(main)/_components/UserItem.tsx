"use client";

import { redirect } from "next/navigation";
import { SignOutButton, useClerk, UserAvatar, useUser } from "@clerk/nextjs";
import { ChevronsLeftRight, LogOut, Settings } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@ui/dropdown-menu";
import { Button } from "@ui/button";

const UserItem = () => {
  const { user, isSignedIn } = useUser();
  const { openUserProfile } = useClerk();

  if (!isSignedIn) redirect("/");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" className="w-full my-4 cursor-pointer">
            <UserAvatar />
            <p className="line-clamp-1">{user?.fullName}</p>
            <ChevronsLeftRight className="rotate-90" />
          </Button>
        }
      />
      <DropdownMenuContent>
        <p className="p-2 text-xs">{user.emailAddresses[0].emailAddress}</p>
        <DropdownMenuItem>
          <UserAvatar />
          <p className="line-clamp-1">{user?.fullName}&apos;s Notion Clone</p>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Button
            variant="ghost"
            className="w-full justify-start cursor-pointer"
            onClick={() => openUserProfile()}
          >
            <Settings />
            Manage
          </Button>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <SignOutButton>
            <Button
              variant="ghost"
              className="w-full justify-start cursor-pointer"
            >
              <LogOut />
              Sign Out
            </Button>
          </SignOutButton>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserItem;
