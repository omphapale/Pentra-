
import React, { useMemo, useState } from "react";
import {
  TrendingUp,
  Target,
  IndianRupee,
  BriefcaseBusiness,
  Search,
  Plus,
  Download,
  ArrowUpRight,
  Handshake,
  FileText,
  Clock3,
  X,
} from "lucide-react";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Tabs from "../components/ui/Tabs";
import StatusBadge from "../components/ui/StatusBadge";
import EmptyState from "../components/ui/EmptyState";

import { opportunities, salesSummary } from "../data/sales";
import { clients } from "../data/clients";
import { formatCurrency } from "../utils/status";

const Sales = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("All");

  const stages = ["Discovery", "Qualified", "Proposal", "Negotiation"];

  const getCount = (status) =>
    opportunities.filter((item) => item.status === status).length;

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((item) => {
      const client = clients.find((c) => c.id === item.clientId);

      const matchesSearch = [
        item.name,
        item.client,
        item.id,
        client?.name,
        item.status,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesStatus =
        activeTab === "All" || item.status === activeTab;

      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, activeTab]);

  const tabs = [
    { label: "All", value: "All", count: opportunities.length },
    ...stages.map((stage) => ({
      label: stage,
      value: stage,
      count: getCount(stage),
    })),
  ];

  const handleExport = () => {
    const headers = [
      "Opportunity ID",
      "Opportunity",
      "Client",
      "Value",
      "Stage",
    ];

    const rows = filteredOpportunities.map((item) => {
      const client = clients.find((c) => c.id === item.clientId);
      return [
        item.id,
        item.name,
        client?.name || item.client || "—",
        item.value ?? item.amount ?? 0,
        item.status,
      ];
    });

    const csv = [headers, ...rows]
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
    link.download = "pentra-sales-opportunities.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleAddOpportunity = () => {
    alert("Add Opportunity can be connected to a sales creation form.");
  };

  return (
    <div className="space-y-7 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-1 flex items-center gap-2 text-sm text-slate-500">
            <span>Business</span>
            <span>/</span>
            <span className="text-slate-700">Sales</span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Sales
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Track opportunities, manage your pipeline, and grow client accounts.
          </p>
        </div>

        <Button onClick={handleAddOpportunity}>
          <Plus size={16} className="mr-2" />
          Add Opportunity
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Pipeline"
          value={formatCurrency(salesSummary?.totalPipeline ?? 0)}
          subtitle="Value of active opportunities"
          icon={TrendingUp}
          iconBg="bg-indigo-50"
          iconColor="text-indigo-600"
        />

        <SummaryCard
          title="Active Opportunities"
          value={salesSummary?.activeOpportunities ?? opportunities.length}
          subtitle="Currently in your pipeline"
          icon={Target}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
        />

        <SummaryCard
          title="Negotiation Value"
          value={formatCurrency(salesSummary?.negotiationValue ?? 0)}
          subtitle="Opportunities near closing"
          icon={Handshake}
          iconBg="bg-amber-50"
          iconColor="text-amber-600"
        />

        <SummaryCard
          title="Expected Revenue"
          value={formatCurrency(salesSummary?.expectedRevenue ?? 0)}
          subtitle="Weighted pipeline forecast"
          icon={IndianRupee}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
        />
      </div>

      {/* Pipeline */}
      <Card
        title="Opportunity pipeline"
        subtitle="Track opportunities through each sales stage"
      >
        <div className="grid grid-cols-2 gap-3 pt-2 lg:grid-cols-4">
          {stages.map((stage, index) => {
            const count = getCount(stage);
            const colors = [
              {
                bg: "bg-slate-100",
                text: "text-slate-700",
                bar: "bg-slate-400",
              },
              {
                bg: "bg-blue-50",
                text: "text-blue-700",
                bar: "bg-blue-500",
              },
              {
                bg: "bg-indigo-50",
                text: "text-indigo-700",
                bar: "bg-indigo-500",
              },
              {
                bg: "bg-amber-50",
                text: "text-amber-700",
                bar: "bg-amber-500",
              },
            ][index];

            return (
              <button
                key={stage}
                onClick={() => setActiveTab(stage)}
                className={`${colors.bg} rounded-xl p-4 text-left transition hover:ring-1 hover:ring-slate-300`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-sm font-medium ${colors.text}`}>
                    {stage}
                  </span>
                  <span className={`h-2 w-2 rounded-full ${colors.bar}`} />
                </div>

                <p className="mt-3 text-2xl font-semibold text-slate-900">
                  {count}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {count === 1 ? "Opportunity" : "Opportunities"}
                </p>
              </button>
            );
          })}
        </div>
      </Card>

      {/* Opportunities */}
      <Card padding="md">
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Opportunities
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Manage and monitor your active sales opportunities.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="w-full sm:w-64">
              <Input
                placeholder="Search opportunities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={Search}
              />
            </div>

            <Button variant="outline" onClick={handleExport}>
              <Download size={15} className="mr-2" />
              Export CSV
            </Button>
          </div>
        </div>

        <div className="mb-5 overflow-x-auto">
          <Tabs
            tabs={tabs}
            activeTab={activeTab}
            onChange={setActiveTab}
          />
        </div>

        {filteredOpportunities.length === 0 ? (
          <EmptyState
            icon={Target}
            title="No opportunities found"
            description="Try another search term or select a different pipeline stage."
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchTerm("");
                  setActiveTab("All");
                }}
              >
                Clear filters
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-medium uppercase tracking-wide text-slate-400">
                  <th className="px-3 py-3">Opportunity</th>
                  <th className="px-3 py-3">Client</th>
                  <th className="px-3 py-3">Value</th>
                  <th className="px-3 py-3">Stage</th>
                  <th className="px-3 py-3">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredOpportunities.map((item) => {
                  const client = clients.find(
                    (c) => c.id === item.clientId
                  );

                  return (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-slate-50/70"
                    >
                      <td className="px-3 py-4">
                        <div className="flex items-center gap-3">
                          <div className="rounded-lg bg-indigo-50 p-2.5 text-indigo-600">
                            <BriefcaseBusiness size={17} />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-800">
                              {item.name}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              {item.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-3 py-4">
                        <p className="text-sm font-medium text-slate-700">
                          {client?.name || item.client || "—"}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {client?.industry || "Client account"}
                        </p>
                      </td>

                      <td className="px-3 py-4">
                        <p className="text-sm font-semibold text-slate-800">
                          {formatCurrency(item.value ?? item.amount ?? 0)}
                        </p>
                      </td>

                      <td className="px-3 py-4">
                        <StatusBadge status={item.status} />
                      </td>

                      <td className="px-3 py-4">
                        <button
                          onClick={() =>
                            alert(
                              `Opportunity: ${item.name}\nClient: ${
                                client?.name || item.client || "—"
                              }\nStage: ${item.status}`
                            )
                          }
                          className="inline-flex h-8 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                        >
                          View details
                          <ArrowUpRight size={13} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>
            Showing {filteredOpportunities.length} of {opportunities.length} opportunities
          </span>
          <span>Sales pipeline overview</span>
        </div>
      </Card>

      {/* Sales insights */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card
          title="Pipeline insights"
          subtitle="Current opportunity distribution"
        >
          <div className="space-y-4 pt-2">
            {stages.map((stage) => {
              const count = getCount(stage);
              const percentage = opportunities.length
                ? (count / opportunities.length) * 100
                : 0;

              return (
                <div key={stage}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm text-slate-600">{stage}</span>
                    <span className="text-sm font-medium text-slate-800">
                      {count}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-indigo-500 transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card
          title="Sales workflow"
          subtitle="Keep opportunities moving forward"
        >
          <div className="space-y-4 pt-2">
            <WorkflowRow
              icon={Search}
              title="Discovery"
              description="Understand client needs and project scope."
            />
            <WorkflowRow
              icon={Target}
              title="Qualification"
              description="Evaluate fit, requirements, and opportunity value."
            />
            <WorkflowRow
              icon={FileText}
              title="Proposal"
              description="Share scope, pricing, and project expectations."
            />
            <WorkflowRow
              icon={Handshake}
              title="Negotiation"
              description="Finalize terms and move toward closing."
            />
          </div>
        </Card>
      </div>
    </div>
  );
};

const SummaryCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  iconBg,
  iconColor,
}) => (
  <Card padding="md">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
          {value}
        </p>
        <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
      </div>

      <div className={`rounded-xl p-3 ${iconBg} ${iconColor}`}>
        <Icon size={19} />
      </div>
    </div>
  </Card>
);

const WorkflowRow = ({ icon: Icon, title, description }) => (
  <div className="flex items-start gap-3">
    <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
      <Icon size={17} />
    </div>
    <div>
      <p className="text-sm font-medium text-slate-800">{title}</p>
      <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
    </div>
  </div>
);

export default Sales;
