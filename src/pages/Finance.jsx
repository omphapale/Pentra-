
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Wallet,
  IndianRupee,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Clock3,
  Search,
  Plus,
  Download,
  SlidersHorizontal,
  FileText,
  CalendarDays,
  ArrowUpRight,
  X,
  Receipt,
  CircleDollarSign,
} from "lucide-react";

import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Tabs from "../components/ui/Tabs";
import StatusBadge from "../components/ui/StatusBadge";
import EmptyState from "../components/ui/EmptyState";

import { invoices, financeSummary } from "../data/finance";
import { clients } from "../data/clients";

import { formatCurrency, formatDate } from "../utils/status";

const Finance = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [dateFilter, setDateFilter] = useState("All");

  const tabs = [
    { label: "All invoices", value: "All", count: invoices.length },
    {
      label: "Paid",
      value: "Paid",
      count: invoices.filter((item) => item.status === "Paid").length,
    },
    {
      label: "Pending",
      value: "Pending",
      count: invoices.filter((item) => item.status === "Pending").length,
    },
    {
      label: "Overdue",
      value: "Overdue",
      count: invoices.filter((item) => item.status === "Overdue").length,
    },
    {
      label: "Draft",
      value: "Draft",
      count: invoices.filter((item) => item.status === "Draft").length,
    },
  ];

  const getClient = (clientId) =>
    clients.find((client) => client.id === clientId);

  const filteredInvoices = useMemo(() => {
    return invoices.filter((invoice) => {
      const client = clients.find(
        (item) => item.id === invoice.clientId
      );

      const matchesTab =
        activeTab === "All" || invoice.status === activeTab;

      const searchValues = [
        invoice.id,
        invoice.client,
        invoice.clientName,
        client?.name,
        invoice.status,
      ];

      const matchesSearch = searchValues
        .filter(Boolean)
        .some((value) =>
          value.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const dueDate = invoice.dueDate
        ? new Date(invoice.dueDate)
        : null;

      const now = new Date();
      const matchesDate =
        dateFilter === "All" ||
        (dueDate &&
          (dateFilter === "This month"
            ? dueDate.getMonth() === now.getMonth() &&
              dueDate.getFullYear() === now.getFullYear()
            : dateFilter === "This year"
              ? dueDate.getFullYear() === now.getFullYear()
              : true));

      return matchesTab && matchesSearch && matchesDate;
    });
  }, [activeTab, searchTerm, dateFilter]);

  const totalPaid = invoices
    .filter((invoice) => invoice.status === "Paid")
    .reduce(
      (total, invoice) => total + Number(invoice.amount || 0),
      0
    );

  const totalPending = invoices
    .filter((invoice) => invoice.status === "Pending")
    .reduce(
      (total, invoice) => total + Number(invoice.amount || 0),
      0
    );

  const totalOverdue = invoices
    .filter((invoice) => invoice.status === "Overdue")
    .reduce(
      (total, invoice) => total + Number(invoice.amount || 0),
      0
    );

  const totalDraft = invoices
    .filter((invoice) => invoice.status === "Draft")
    .reduce(
      (total, invoice) => total + Number(invoice.amount || 0),
      0
    );

  const handleExport = () => {
    const headers = [
      "Invoice ID",
      "Client",
      "Amount",
      "Status",
      "Due Date",
    ];

    const rows = filteredInvoices.map((invoice) => {
      const client = getClient(invoice.clientId);

      return [
        invoice.id,
        client?.name || invoice.client || invoice.clientName || "",
        invoice.amount || 0,
        invoice.status,
        invoice.dueDate || "",
      ];
    });

    const csv = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "pentra-finance-invoices.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const summaryCards = [
    {
      label: "Monthly revenue",
      value: formatCurrency(financeSummary.monthlyRevenue),
      description: "Revenue overview",
      icon: TrendingUp,
      iconStyle: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Total outstanding",
      value: formatCurrency(financeSummary.totalOutstanding),
      description: "Pending client payments",
      icon: Wallet,
      iconStyle: "bg-amber-50 text-amber-600",
    },
    {
      label: "Overdue amount",
      value: formatCurrency(financeSummary.overdueAmount),
      description: `${invoices.filter((i) => i.status === "Overdue").length} overdue invoices`,
      icon: AlertCircle,
      iconStyle: "bg-red-50 text-red-600",
    },
    {
      label: "Paid amount",
      value: formatCurrency(financeSummary.paidAmount),
      description: "Successfully collected",
      icon: CheckCircle2,
      iconStyle: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Wallet size={15} />
            <span>Business</span>
            <span>/</span>
            <span className="text-gray-600">Finance</span>
          </div>

          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-gray-900">
            Finance
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Track revenue, manage invoices, and monitor client payments.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            icon={Download}
            onClick={handleExport}
          >
            Export CSV
          </Button>

          <Button
            icon={Plus}
            onClick={() =>
              alert("New invoice creation can be connected to a form next.")
            }
          >
            Create Invoice
          </Button>
        </div>
      </section>

      {/* Financial summary */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((item) => {
          const Icon = item.icon;

          return (
            <Card key={item.label} padding="md">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  {item.label}
                </span>

                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${item.iconStyle}`}
                >
                  <Icon size={18} />
                </div>
              </div>

              <p className="mt-3 text-2xl font-semibold tracking-tight text-gray-900">
                {item.value}
              </p>

              <p className="mt-1 text-xs text-gray-400">
                {item.description}
              </p>
            </Card>
          );
        })}
      </section>

      {/* Payment overview */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card
          title="Payment overview"
          subtitle="Distribution of invoice amounts"
          className="xl:col-span-2"
        >
          <div className="space-y-5">
            {[
              {
                label: "Paid",
                amount: totalPaid,
                color: "bg-emerald-500",
                text: "text-emerald-600",
              },
              {
                label: "Pending",
                amount: totalPending,
                color: "bg-amber-500",
                text: "text-amber-600",
              },
              {
                label: "Overdue",
                amount: totalOverdue,
                color: "bg-red-500",
                text: "text-red-600",
              },
              {
                label: "Draft",
                amount: totalDraft,
                color: "bg-gray-400",
                text: "text-gray-500",
              },
            ].map((item) => {
              const percentage =
                financeSummary.totalInvoices > 0
                  ? (item.amount /
                      (totalPaid + totalPending + totalOverdue + totalDraft || 1)) *
                    100
                  : 0;

              return (
                <div key={item.label}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${item.color}`}
                      />
                      <span className="text-sm text-gray-600">
                        {item.label}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-sm font-semibold text-gray-800">
                        {formatCurrency(item.amount)}
                      </span>
                      <span className={`ml-2 text-xs ${item.text}`}>
                        {percentage.toFixed(0)}%
                      </span>
                    </div>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card
          title="Collection summary"
          subtitle="Invoice collection status"
        >
          <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Receipt size={21} />
            </div>
            <div>
              <p className="text-xs text-gray-500">Total invoices</p>
              <p className="text-2xl font-semibold text-gray-900">
                {financeSummary.totalInvoices}
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {[
              {
                label: "Paid invoices",
                value: invoices.filter((i) => i.status === "Paid").length,
                color: "text-emerald-600",
              },
              {
                label: "Pending invoices",
                value: invoices.filter((i) => i.status === "Pending").length,
                color: "text-amber-600",
              },
              {
                label: "Overdue invoices",
                value: invoices.filter((i) => i.status === "Overdue").length,
                color: "text-red-600",
              },
              {
                label: "Draft invoices",
                value: invoices.filter((i) => i.status === "Draft").length,
                color: "text-gray-500",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between"
              >
                <span className="text-sm text-gray-500">
                  {item.label}
                </span>
                <span className={`text-sm font-semibold ${item.color}`}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Overdue alert */}
      {totalOverdue > 0 && (
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-red-100 bg-red-50 p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-red-500">
              <AlertCircle size={18} />
            </div>

            <div>
              <p className="text-sm font-semibold text-red-800">
                Overdue payments require attention
              </p>
              <p className="mt-1 text-xs text-red-600">
                {formatCurrency(totalOverdue)} across{" "}
                {invoices.filter((i) => i.status === "Overdue").length} overdue invoice(s).
                Follow up with the respective clients.
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveTab("Overdue")}
            className="shrink-0 text-left text-xs font-semibold text-red-700 hover:underline"
          >
            View overdue invoices →
          </button>
        </div>
      )}

      {/* Invoice management */}
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-gray-900">
            Invoices
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            View and manage all client invoices.
          </p>
        </div>

        <Card padding="md">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
              <div className="w-full lg:max-w-sm">
                <Input
                  placeholder="Search invoice or client..."
                  value={searchTerm}
                  onChange={(event) =>
                    setSearchTerm(event.target.value)
                  }
                  icon={Search}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="outline"
                  icon={SlidersHorizontal}
                  onClick={() => setShowFilters(!showFilters)}
                >
                  Filters
                </Button>
              </div>
            </div>

            {showFilters && (
              <div className="flex flex-wrap items-center gap-3 border-t border-gray-100 pt-4">
                <label className="text-xs font-medium text-gray-500">
                  Due date
                </label>

                <select
                  value={dateFilter}
                  onChange={(event) =>
                    setDateFilter(event.target.value)
                  }
                  className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-indigo-400"
                >
                  <option value="All">All dates</option>
                  <option value="This month">This month</option>
                  <option value="This year">This year</option>
                </select>

                <button
                  onClick={() => {
                    setDateFilter("All");
                    setSearchTerm("");
                    setActiveTab("All");
                  }}
                  className="flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700"
                >
                  <X size={14} />
                  Clear filters
                </button>
              </div>
            )}

            <div className="overflow-x-auto">
              <Tabs
                tabs={tabs}
                activeTab={activeTab}
                onChange={setActiveTab}
              />
            </div>
          </div>
        </Card>

        {/* Invoice table */}
        {filteredInvoices.length > 0 ? (
          <Card padding="none">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead className="border-b border-gray-100 bg-gray-50">
                  <tr>
                    {[
                      "Invoice",
                      "Client",
                      "Amount",
                      "Due date",
                      "Status",
                      "",
                    ].map((heading, index) => (
                      <th
                        key={index}
                        className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-400"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {filteredInvoices.map((invoice) => {
                    const client = getClient(invoice.clientId);

                    return (
                      <tr
                        key={invoice.id}
                        className="border-b border-gray-100 transition hover:bg-gray-50 last:border-0"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-500">
                              <FileText size={16} />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-gray-800">
                                {invoice.id}
                              </p>
                              <p className="mt-1 text-xs text-gray-400">
                                Invoice
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          {client ? (
                            <Link
                              to={`/clients/${client.id}`}
                              className="text-sm font-medium text-gray-700 hover:text-indigo-600"
                            >
                              {client.name}
                            </Link>
                          ) : (
                            <span className="text-sm text-gray-600">
                              {invoice.client || invoice.clientName || "Unknown client"}
                            </span>
                          )}
                        </td>

                        <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                          {formatCurrency(invoice.amount)}
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <CalendarDays
                              size={14}
                              className="text-gray-400"
                            />
                            {formatDate(invoice.dueDate)}
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <StatusBadge status={invoice.status} />
                        </td>

                        <td className="px-5 py-4 text-right">
                          {client && (
                            <Link
                              to={`/clients/${client.id}`}
                              className="inline-flex items-center justify-center text-gray-400 hover:text-indigo-600"
                              aria-label={`Open ${client.name}`}
                            >
                              <ArrowUpRight size={17} />
                            </Link>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col justify-between gap-2 border-t border-gray-100 px-5 py-3 sm:flex-row sm:items-center">
              <p className="text-xs text-gray-400">
                Showing {filteredInvoices.length} invoices
              </p>
              <p className="text-xs text-gray-400">
                Values displayed in INR
              </p>
            </div>
          </Card>
        ) : (
          <Card>
            <EmptyState
              icon={Receipt}
              title="No invoices found"
              description="Try adjusting your search or filters to find the invoice."
              action={
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm("");
                    setActiveTab("All");
                    setDateFilter("All");
                  }}
                >
                  Clear filters
                </Button>
              }
            />
          </Card>
        )}
      </section>
    </div>
  );
};

export default Finance;
