import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  BriefcaseBusiness,
  Users,
  Wallet,
  UserRoundCheck,
  AlertCircle,
  CalendarDays,
  Activity,
  CircleDot,
  MessageSquare,
  TrendingUp,
} from "lucide-react";

import Card from "../components/ui/Card";
import StatusBadge from "../components/ui/StatusBadge";

import { projects } from "../data/projects";
import { clients } from "../data/clients";
import { invoices, financeSummary } from "../data/finance";
import { candidates } from "../data/hiring";
import { opportunities, salesSummary } from "../data/sales";
import { activities, attentionItems } from "../data/activity";

import { formatCurrency, formatDate } from "../utils/status";

const Home = () => {
  const waitingOnClient = attentionItems.filter(
    (item) => item.waitingOn === "Waiting on Client"
  );

  const waitingOnUs = attentionItems.filter(
    (item) => item.waitingOn === "Waiting on Us"
  );

  const activeProjects = projects.filter(
    (project) => project.status !== "Completed"
  );

  const activeClients = clients.filter(
    (client) => client.status === "Active"
  );

  const overdueInvoices = invoices.filter(
    (invoice) => invoice.status === "Overdue"
  );

  const shortlistedCandidates = candidates.filter(
    (candidate) => candidate.status === "Shortlisted"
  );

  const recentActivities = [...activities].slice(0, 5);

  const stats = [
    {
      label: "Active Projects",
      value: activeProjects.length,
      description: `${projects.length} total projects`,
      icon: BriefcaseBusiness,
      iconStyle: "bg-indigo-50 text-indigo-600",
      link: "/projects",
    },
    {
      label: "Active Clients",
      value: activeClients.length,
      description: "Across your workspace",
      icon: Users,
      iconStyle: "bg-blue-50 text-blue-600",
      link: "/clients",
    },
    {
      label: "Outstanding",
      value: formatCurrency(financeSummary.totalOutstanding),
      description: `${overdueInvoices.length} overdue invoices`,
      icon: Wallet,
      iconStyle: "bg-amber-50 text-amber-600",
      link: "/finance",
    },
    {
      label: "Shortlisted",
      value: shortlistedCandidates.length,
      description: "Candidates ready for review",
      icon: UserRoundCheck,
      iconStyle: "bg-emerald-50 text-emerald-600",
      link: "/hiring",
    },
  ];

  const getClientName = (clientId) =>
    clients.find((client) => client.id === clientId)?.name || "Unknown client";

  const getModuleIcon = (module) => {
    const icons = {
      Projects: BriefcaseBusiness,
      Clients: Users,
      Finance: Wallet,
      Hiring: UserRoundCheck,
      Sales: TrendingUp,
    };

    return icons[module] || Activity;
  };

  const AttentionList = ({ items, emptyMessage }) => (
    <div className="space-y-0">
      {items.length === 0 ? (
        <div className="py-8 text-center text-sm text-gray-400">
          {emptyMessage}
        </div>
      ) : (
        items.map((item, index) => (
          <div
            key={item.id}
            className={`flex items-start gap-3 py-4 ${
              index !== items.length - 1 ? "border-b border-gray-100" : ""
            }`}
          >
            <div
              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                item.priority === "High"
                  ? "bg-red-50 text-red-500"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {item.priority === "High" ? (
                <AlertCircle size={16} />
              ) : (
                <CircleDot size={16} />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-gray-800">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                {getClientName(item.clientId)} · {item.module}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <StatusBadge status={item.priority} />
                <span className="text-xs text-gray-400">
                  Due {formatDate(item.dueDate)}
                </span>
              </div>
            </div>

            <Link
              to={
                item.module === "Clients"
                  ? `/clients/${item.clientId}`
                  : `/${item.module.toLowerCase()}`
              }
              className="mt-1 text-gray-400 transition hover:text-indigo-600"
              aria-label={`Open ${item.title}`}
            >
              <ArrowUpRight size={17} />
            </Link>
          </div>
        ))
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Welcome section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-indigo-600">
            Workspace overview
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-gray-900">
            Good to see you again
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Here's what's happening across your workspace today.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <CalendarDays size={16} />
          <span>
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Link
              to={stat.link}
              key={stat.label}
              className="group rounded-xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.iconStyle}`}
                >
                  <Icon size={19} />
                </div>
                <ArrowUpRight
                  size={17}
                  className="text-gray-300 transition group-hover:text-indigo-600"
                />
              </div>

              <p className="mt-4 text-sm text-gray-500">{stat.label}</p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-gray-900">
                {stat.value}
              </h2>
              <p className="mt-1 text-xs text-gray-400">
                {stat.description}
              </p>
            </Link>
          );
        })}
      </section>

      {/* Attention overview */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-gray-900">
              Needs attention
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Keep track of pending actions across your workspace.
            </p>
          </div>
          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
            {attentionItems.length} items
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {/* Waiting on client */}
          <Card
            title="Waiting on Client"
            subtitle="Actions that need a response from clients"
          >
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              <span className="text-xs font-medium text-amber-700">
                {waitingOnClient.length} pending
              </span>
            </div>
            <AttentionList
              items={waitingOnClient}
              emptyMessage="No pending client actions."
            />
          </Card>

          {/* Waiting on us */}
          <Card
            title="Waiting on Us"
            subtitle="Actions your team needs to complete"
          >
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              <span className="text-xs font-medium text-blue-700">
                {waitingOnUs.length} pending
              </span>
            </div>
            <AttentionList
              items={waitingOnUs}
              emptyMessage="Your team is all caught up."
            />
          </Card>
        </div>
      </section>

      {/* Projects and finance */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card
          title="Active projects"
          subtitle="A quick look at ongoing work"
          action={
            <Link
              to="/projects"
              className="flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700"
            >
              View all <ArrowRight size={14} />
            </Link>
          }
          className="xl:col-span-2"
        >
          <div className="divide-y divide-gray-100">
            {activeProjects.slice(0, 4).map((project) => (
              <div key={project.id} className="py-4 first:pt-1 last:pb-1">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-gray-800">
                      {project.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {project.client} · {project.owner}
                    </p>
                  </div>
                  <StatusBadge status={project.status} />
                </div>

                <div className="mt-3 flex items-center gap-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.max(0, project.progress || 0)
                        )}%`,
                      }}
                    />
                  </div>
                  <span className="w-9 text-right text-xs font-medium text-gray-500">
                    {project.progress}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card
          title="Finance snapshot"
          subtitle="Your current financial overview"
          action={
            <Link
              to="/finance"
              className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
            >
              View all
            </Link>
          }
        >
          <div className="rounded-xl bg-gray-50 p-4">
            <p className="text-xs text-gray-500">Monthly revenue</p>
            <p className="mt-1 text-2xl font-semibold text-gray-900">
              {formatCurrency(financeSummary.monthlyRevenue)}
            </p>
            <div className="mt-2 flex items-center gap-1 text-xs text-emerald-600">
              <TrendingUp size={14} />
              <span>Revenue overview</span>
            </div>
          </div>

          <div className="mt-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Outstanding</span>
              <span className="text-sm font-semibold text-gray-900">
                {formatCurrency(financeSummary.totalOutstanding)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Overdue</span>
              <span className="text-sm font-semibold text-red-600">
                {formatCurrency(financeSummary.overdueAmount)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Paid</span>
              <span className="text-sm font-semibold text-emerald-600">
                {formatCurrency(financeSummary.paidAmount)}
              </span>
            </div>
          </div>

          {overdueInvoices.length > 0 && (
            <div className="mt-5 rounded-lg border border-red-100 bg-red-50 p-3">
              <div className="flex items-start gap-2">
                <AlertCircle
                  size={16}
                  className="mt-0.5 shrink-0 text-red-500"
                />
                <div>
                  <p className="text-xs font-semibold text-red-700">
                    {overdueInvoices.length} overdue invoice
                    {overdueInvoices.length > 1 ? "s" : ""}
                  </p>
                  <p className="mt-1 text-xs text-red-600">
                    Follow up on pending client payments.
                  </p>
                </div>
              </div>
            </div>
          )}
        </Card>
      </section>

      {/* Recent activity and sales */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card
          title="Recent activity"
          subtitle="Latest updates from your workspace"
          action={
            <Activity size={17} className="text-gray-400" />
          }
          className="xl:col-span-2"
        >
          <div className="space-y-5">
            {recentActivities.map((activity) => {
              const Icon = getModuleIcon(activity.module);

              return (
                <div key={activity.id} className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                    <Icon size={16} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-gray-800">
                      {activity.description || activity.title}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {activity.user || activity.actor || "Workspace update"}
                      {activity.time ? ` · ${activity.time}` : ""}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card
          title="Sales pipeline"
          subtitle="Current business opportunities"
          action={
            <Link
              to="/sales"
              className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
            >
              View all
            </Link>
          }
        >
          <p className="text-xs text-gray-500">Total pipeline value</p>
          <p className="mt-1 text-2xl font-semibold text-gray-900">
            {formatCurrency(salesSummary.totalPipeline)}
          </p>

          <div className="my-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Active deals</span>
              <span className="text-sm font-semibold text-gray-900">
                {salesSummary.activeOpportunities}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Negotiation</span>
              <span className="text-sm font-semibold text-gray-900">
                {formatCurrency(salesSummary.negotiationValue)}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Proposals sent</span>
              <span className="text-sm font-semibold text-gray-900">
                {salesSummary.proposalsSent}
              </span>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-4">
            <p className="mb-3 text-xs font-medium text-gray-500">
              Latest opportunities
            </p>
            {opportunities.slice(0, 2).map((opportunity) => (
              <div
                key={opportunity.id}
                className="mb-3 flex items-start justify-between gap-2 last:mb-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-gray-800">
                    {opportunity.name}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {opportunity.client}
                  </p>
                </div>
                <StatusBadge status={opportunity.status} />
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Client message highlight */}
      {clients.find((client) => client.id === "CL-001") && (
        <Card
          title="Latest client message"
          subtitle="Stay close to important client conversations"
          action={
            <MessageSquare size={17} className="text-gray-400" />
          }
        >
          {(() => {
            const client = clients.find(
              (item) => item.id === "CL-001"
            );

            return (
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex min-w-0 gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                    {client.initials}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-gray-900">
                        {client.contactPerson}
                      </p>
                      <span className="text-xs text-gray-400">
                        {client.name} · {client.messageDate || client.lastContact}
                      </span>
                    </div>

                    <p className="mt-2 max-w-3xl text-sm leading-6 text-gray-600">
                      “{client.lastMessage}”
                    </p>
                  </div>
                </div>

                <Link
                  to={`/clients/${client.id}`}
                  className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
                >
                  Open client <ArrowUpRight size={16} />
                </Link>
              </div>
            );
          })()}
        </Card>
      )}
    </div>
  );
};

export default Home;
