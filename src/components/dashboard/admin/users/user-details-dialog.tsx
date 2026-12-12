"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// The user shape used by the Manage Users page.
export type TAdminUser = {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role?: string;
  isBlocked?: boolean;
  businessName?: string;
  subscriptionPlan?: string;
  createdAt?: string;
};

type TUserDetailsDialogProps = {
  user: TAdminUser | null;
  onClose: () => void;
};

const UserDetailsDialog = ({ user, onClose }: TUserDetailsDialogProps) => {
  const role = user?.role || "customer";

  return (
    <Dialog
      open={user !== null}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <DialogContent className="sm:max-w-md">
        {user ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-[#3F3330]">
                User details
              </DialogTitle>
              <DialogDescription>
                Information about this WedPlan account.
              </DialogDescription>
            </DialogHeader>

            <div className="flex items-center gap-3">
              <Avatar className="border border-[#EADFD3]">
                {user.image ? (
                  <AvatarImage src={user.image} alt={user.name} />
                ) : null}
                <AvatarFallback className="bg-[#F6EDE6] font-medium text-[#8B2E3F]">
                  {user.name ? user.name.charAt(0).toUpperCase() : "?"}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0">
                <p className="truncate font-semibold text-[#3F3330]">
                  {user.name}
                </p>
                <p className="truncate text-sm text-[#7A6A62]">{user.email}</p>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[#7A6A62]">Role</span>
                <Badge className="bg-[#F6EDE6] capitalize text-[#8B2E3F]">
                  {role}
                </Badge>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-[#7A6A62]">Business name</span>
                <span className="text-right font-medium text-[#3F3330]">
                  {user.businessName || "—"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-[#7A6A62]">Subscription</span>
                <span className="font-medium capitalize text-[#3F3330]">
                  {user.subscriptionPlan || "free"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-[#7A6A62]">Account status</span>
                {user.isBlocked ? (
                  <Badge className="bg-red-50 text-red-700">Blocked</Badge>
                ) : (
                  <Badge className="bg-green-50 text-green-700">Active</Badge>
                )}
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-[#7A6A62]">Joined</span>
                <span className="font-medium text-[#3F3330]">
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : "—"}
                </span>
              </div>
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
};

export default UserDetailsDialog;
