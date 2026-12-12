"use client";

import { useEffect, useState } from "react";
import { CreditCard, Loader2, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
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
import {
  formatAmount,
  formatDate,
  getPaymentStatusClass,
} from "@/lib/format";
import { getAllTransactions } from "@/lib/transactions";
import { TTransaction } from "@/types";

const AdminTransactionsTable = () => {
  const [transactions, setTransactions] = useState<TTransaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    async function loadTransactions() {
      const result = await getAllTransactions();

      if (!result.ok) {
        toast.add({
          title: "Could not load transactions",
          description: result.data?.message || "Please try again.",
          type: "error",
        });
        setIsLoading(false);
        return;
      }

      setTransactions(Array.isArray(result.data) ? result.data : []);
      setIsLoading(false);
    }

    loadTransactions();
  }, []);

  // Keep only the transactions that match the search text and selected status.
  const filteredTransactions = transactions.filter((transaction) => {
    const text = search.toLowerCase();

    const matchesSearch =
      (transaction.vendorEmail || "").toLowerCase().includes(text) ||
      (transaction.stripeSessionId || "").toLowerCase().includes(text);

    const matchesStatus =
      statusFilter === "all" || transaction.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  function renderRows() {
    if (isLoading) {
      return (
        <TableRow>
          <TableCell colSpan={5} className="h-32 text-center">
            <span className="inline-flex items-center gap-2 text-[#7A6A62]">
              <Loader2 className="size-4 animate-spin" />
              Loading transactions...
            </span>
          </TableCell>
        </TableRow>
      );
    }

    if (filteredTransactions.length === 0) {
      return (
        <TableRow>
          <TableCell colSpan={5} className="h-40 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="flex size-12 items-center justify-center rounded-full bg-[#F6EDE6]">
                <CreditCard className="size-5 text-[#8B2E3F]" />
              </div>
              <p className="font-medium text-[#3F3330]">No transactions found</p>
              <p className="text-sm text-[#7A6A62]">
                Try a different search or status filter.
              </p>
            </div>
          </TableCell>
        </TableRow>
      );
    }

    return filteredTransactions.map((transaction) => (
      <TableRow key={transaction._id}>
        <TableCell>
          <p className="font-medium text-[#3F3330]">
            {transaction.vendorName || transaction.vendorEmail || "WedPlan Vendor"}
          </p>
          <p className="max-w-[180px] truncate text-xs text-[#7A6A62]">
            {transaction.vendorEmail || transaction.stripeSessionId || "No Stripe session"}
          </p>
        </TableCell>

        <TableCell className="capitalize text-[#5C4F49]">
          {transaction.plan.split("-").join(" ")}
        </TableCell>

        <TableCell className="font-medium text-[#3F3330]">
          {formatAmount(transaction.amount, transaction.currency)}
        </TableCell>

        <TableCell>
          <Badge className={getPaymentStatusClass(transaction.status)}>
            {transaction.status}
          </Badge>
        </TableCell>

        <TableCell className="text-[#5C4F49]">
          {formatDate(transaction.createdAt)}
        </TableCell>
      </TableRow>
    ));
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Page heading */}
      <div className="space-y-2">
        <div className="flex size-11 items-center justify-center rounded-full bg-[#F6EDE6]">
          <CreditCard className="size-5 text-[#8B2E3F]" />
        </div>
        <h1 className="text-3xl font-bold text-[#3F3330]">Transactions</h1>
        <p className="text-[#7A6A62]">
          View all premium subscription payments made by vendors.
        </p>
      </div>

      <Card className="border-[#EADFD3]">
        <CardHeader>
          <CardTitle className="text-[#3F3330]">All transactions</CardTitle>
          <CardDescription>
            Search by vendor email or Stripe session and filter by status.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Search and status filter */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#7A6A62]" />
              <Input
                className="h-10 border-[#EADFD3] bg-[#FFFBF7] pl-9"
                placeholder="Search by vendor email"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <NativeSelect
              className="h-10 w-full sm:w-44 [&_select]:h-10 [&_select]:bg-[#FFFBF7]"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <NativeSelectOption value="all">
                All statuses
              </NativeSelectOption>
              <NativeSelectOption value="success">Success</NativeSelectOption>
              <NativeSelectOption value="pending">Pending</NativeSelectOption>
              <NativeSelectOption value="failed">Failed</NativeSelectOption>
            </NativeSelect>
          </div>

          {/* Transactions table */}
          <div className="rounded-xl border border-[#EADFD3]">
            <Table className="[&_td]:px-3 [&_th]:px-3">
              <TableHeader>
                <TableRow className="bg-[#FFFBF7] hover:bg-[#FFFBF7]">
                  <TableHead className="text-[#7A6A62]">Vendor</TableHead>
                  <TableHead className="text-[#7A6A62]">Plan</TableHead>
                  <TableHead className="text-[#7A6A62]">Amount</TableHead>
                  <TableHead className="text-[#7A6A62]">Status</TableHead>
                  <TableHead className="text-[#7A6A62]">Date</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>{renderRows()}</TableBody>
            </Table>
          </div>

          <p className="text-xs text-[#7A6A62]">
            Payments are confirmed by Stripe webhooks only. Admins cannot change
            a payment status here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminTransactionsTable;
