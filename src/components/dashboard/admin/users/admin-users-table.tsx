"use client";

import { useEffect, useState } from "react";
import {
  Ban,
  CheckCircle2,
  Eye,
  Loader2,
  Search,
  Users,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import UserDetailsDialog, {
  TAdminUser,
} from "@/components/dashboard/admin/users/user-details-dialog";
import { useSession } from "@/lib/auth-client";
import { getAllUsers, updateUserBlocked } from "@/lib/users";

const AdminUsersTable = () => {
  const { data: session } = useSession();
  const myId = session?.user?.id;

  const [users, setUsers] = useState<TAdminUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");

  // The user shown in the details dialog.
  const [selectedUser, setSelectedUser] = useState<TAdminUser | null>(null);

  // The user being blocked or unblocked right now.
  const [updatingId, setUpdatingId] = useState("");

  useEffect(() => {
    async function loadUsers() {
      const result = await getAllUsers();

      if (!result.ok) {
        toast.add({
          title: "Could not load users",
          description: result.data?.message || "Please try again.",
          type: "error",
        });
        setIsLoading(false);
        return;
      }

      setUsers(Array.isArray(result.data) ? result.data : []);

      setIsLoading(false);
    }

    loadUsers();
  }, []);

  // Keep only the users that match the search text and selected role.
  const filteredUsers = users.filter((user) => {
    const text = search.toLowerCase();

    const matchesSearch =
      (user.name || "").toLowerCase().includes(text) ||
      (user.email || "").toLowerCase().includes(text);

    const userRole = user.role || "customer";
    const matchesRole = role === "all" || userRole === role;

    return matchesSearch && matchesRole;
  });

  // Ask the backend to block or unblock one user.
  async function handleBlocked(user: TAdminUser, isBlocked: boolean) {
    setUpdatingId(user._id);

    const result = await updateUserBlocked(user._id, isBlocked);

    if (!result.ok) {
      toast.add({
        title: "Could not update this user",
        description: result.data?.message || "Please try again.",
        type: "error",
      });
      setUpdatingId("");
      return;
    }

    // Update the row on this page without reloading.
    setUsers((oldUsers) =>
      oldUsers.map((item) =>
        item._id === user._id ? { ...item, isBlocked } : item,
      ),
    );

    toast.add({
      title: isBlocked ? "User blocked" : "User unblocked",
      description: isBlocked
        ? "This user can no longer use protected features."
        : "This user can use WedPlan again.",
      type: "success",
    });

    setUpdatingId("");
  }

  function getRoleClass(userRole: string) {
    if (userRole === "admin") {
      return "bg-red-50 text-red-700";
    }

    if (userRole === "vendor") {
      return "bg-[#F6EDE6] text-[#8B2E3F]";
    }

    return "bg-green-50 text-green-700";
  }

  function getInitial(name: string) {
    return name ? name.charAt(0).toUpperCase() : "?";
  }

  function renderRows() {
    if (isLoading) {
      return (
        <TableRow>
          <TableCell colSpan={6} className="h-32 text-center">
            <span className="inline-flex items-center gap-2 text-[#7A6A62]">
              <Loader2 className="size-4 animate-spin" />
              Loading users...
            </span>
          </TableCell>
        </TableRow>
      );
    }

    if (filteredUsers.length === 0) {
      return (
        <TableRow>
          <TableCell colSpan={6} className="h-40 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="flex size-12 items-center justify-center rounded-full bg-[#F6EDE6]">
                <Users className="size-5 text-[#8B2E3F]" />
              </div>
              <p className="font-medium text-[#3F3330]">No users found</p>
              <p className="text-sm text-[#7A6A62]">
                Try a different search or role filter.
              </p>
            </div>
          </TableCell>
        </TableRow>
      );
    }

    return filteredUsers.map((user) => {
      const userRole = user.role || "customer";
      const joinedDate = user.createdAt
        ? new Date(user.createdAt).toLocaleDateString()
        : "—";
      const isWorking = updatingId === user._id;

      return (
        <TableRow key={user._id}>
          <TableCell>
            <div className="flex items-center gap-3">
              <Avatar className="border border-[#EADFD3]">
                {user.image ? (
                  <AvatarImage src={user.image} alt={user.name} />
                ) : null}
                <AvatarFallback className="bg-[#F6EDE6] font-medium text-[#8B2E3F]">
                  {getInitial(user.name)}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0">
                <p className="truncate font-medium text-[#3F3330]">
                  {user.name}
                </p>
                <p className="truncate text-xs text-[#7A6A62]">{user.email}</p>
              </div>
            </div>
          </TableCell>

          <TableCell>
            <Badge className={getRoleClass(userRole)}>{userRole}</Badge>
          </TableCell>

          <TableCell className="text-[#5C4F49]">
            {user.businessName || "—"}
          </TableCell>

          <TableCell>
            {user.isBlocked ? (
              <Badge className="bg-red-50 text-red-700">Blocked</Badge>
            ) : (
              <Badge className="bg-green-50 text-green-700">Active</Badge>
            )}
          </TableCell>

          <TableCell className="text-[#5C4F49]">{joinedDate}</TableCell>

          <TableCell>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="outline"
                className="rounded-full border-[#EADFD3] text-[#3F3330]"
                onClick={() => setSelectedUser(user)}
              >
                <Eye className="size-4" />
                View
              </Button>

              <Button
                size="sm"
                variant={user.isBlocked ? "outline" : "destructive"}
                className={
                  user.isBlocked
                    ? "rounded-full border-[#EADFD3] text-green-700"
                    : "rounded-full"
                }
                disabled={isWorking || user._id === myId}
                onClick={() => handleBlocked(user, !user.isBlocked)}
              >
                {isWorking ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : user.isBlocked ? (
                  <CheckCircle2 className="size-4" />
                ) : (
                  <Ban className="size-4" />
                )}
                {user.isBlocked ? "Unblock" : "Block"}
              </Button>
            </div>
          </TableCell>
        </TableRow>
      );
    });
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Page heading */}
      <div className="space-y-2">
        <div className="flex size-11 items-center justify-center rounded-full bg-[#F6EDE6]">
          <Users className="size-5 text-[#8B2E3F]" />
        </div>
        <h1 className="text-3xl font-bold text-[#3F3330]">Manage Users</h1>
        <p className="text-[#7A6A62]">
          View all registered customers, vendors and admins.
        </p>
      </div>

      <Card className="border-[#EADFD3]">
        <CardHeader>
          <CardTitle className="text-[#3F3330]">All users</CardTitle>
          <CardDescription>
            Search by name or email, filter by role, and block users when
            needed.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Search and role filter */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#7A6A62]" />
              <Input
                className="h-10 border-[#EADFD3] bg-[#FFFBF7] pl-9"
                placeholder="Search by name or email"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <NativeSelect
              className="h-10 w-full sm:w-44 [&_select]:h-10 [&_select]:bg-[#FFFBF7]"
              value={role}
              onChange={(event) => setRole(event.target.value)}
            >
              <NativeSelectOption value="all">All roles</NativeSelectOption>
              <NativeSelectOption value="customer">
                Customers
              </NativeSelectOption>
              <NativeSelectOption value="vendor">Vendors</NativeSelectOption>
              <NativeSelectOption value="admin">Admins</NativeSelectOption>
            </NativeSelect>
          </div>

          {/* Users table */}
          <div className="overflow-x-auto rounded-xl border border-[#EADFD3]">
            <Table className="[&_td]:px-3 [&_th]:px-3">
              <TableHeader>
                <TableRow className="bg-[#FFFBF7] hover:bg-[#FFFBF7]">
                  <TableHead className="text-[#7A6A62]">User</TableHead>
                  <TableHead className="text-[#7A6A62]">Role</TableHead>
                  <TableHead className="text-[#7A6A62]">Business</TableHead>
                  <TableHead className="text-[#7A6A62]">Status</TableHead>
                  <TableHead className="text-[#7A6A62]">Joined</TableHead>
                  <TableHead className="text-[#7A6A62]">Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>{renderRows()}</TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* User details dialog */}
      <UserDetailsDialog
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
      />
    </div>
  );
};

export default AdminUsersTable;
