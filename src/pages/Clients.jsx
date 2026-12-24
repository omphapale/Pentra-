import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Plus,
  Users,
  Building2,
  Mail,
  MapPin,
  ArrowUpRight,
  LayoutGrid,
  List,
  SlidersHorizontal,
  BriefcaseBusiness,
  CalendarDays,
  X,
  Globe,
} from "lucide-react";

import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Tabs from "../components/ui/Tabs";
import StatusBadge from "../components/ui/StatusBadge";
import EmptyState from "../components/ui/EmptyState";

import { clients } from "../data/clients";
import { projects } from "../data/projects";
import { invoices } from "../data/finance";

import { formatCurrency, formatDate } from "../utils/status";

const Clients = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [industryFilter, setIndustryFilter] = useState("All");

  const industries = [
    ...new Set(clients.map((client) => client.industry).filter(Boolean)),
  ];

  const tabs = [
    { label: "All Clients", value: "All", count: clients.length },
    {
      label: "Active",
      value: "Active",
      count: clients.filter((client) => client.status === "Active").length,
    },
    {
      label: "Inactive",
      value: "Inactive",
      count: clients.filter((client) => client.status === "Inactive").length,
    },
  ];

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const matchesTab =
        activeTab === "All" || client.status === activeTab;

      const searchValues = [
        client.name,
        client.contactPerson,
        client.email,
        client.industry,
        client.location,
        client.id,
        client.accountOwner,
      ];

      const matchesSearch = searchValues
        .filter(Boolean)
        .some((value) =>
          value.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesIndustry =
        industryFilter === "All" ||
        client.industry === industryFilter;

      return matchesTab && matchesSearch && matchesIndustry;
    });
  }, [searchTerm, activeTab, industryFilter]);

  const activeClients = clients.filter(
    (client) => client.status === "Active"
  );

  const totalProjects = projects.length;

  const getClientProjects = (clientId) =>
    projects.filter((project) => project.clientId === clientId);

  const getClientInvoices = (clientId) =>
    invoices.filter((invoice) => invoice.clientId === clientId);

  const getClientOutstanding = (clientId) =>
    getClientInvoices(clientId)
      .filter((invoice) =>
        ["Overdue", "Pending"].includes(invoice.status)
      )
      .reduce(
        (total, invoice) => total + Number(invoice.amount || 0),
        0
      );

  const ClientCard = ({ client }) => {
    const clientProjects = getClientProjects(client.id);
    const outstanding = getClientOutstanding(client.id);

    return (
      <Card
        padding="none"
        className="group transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-sm"
      >
        <div className="p-5">
          {/* Client identity */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-semibold text-indigo-700">
                {client.initials ||
                  client.name
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 2)}
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-base font-semibold text-gray-900 group-hover:text-indigo-600">
                  {client.name}
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  {client.industry || "Industry not specified"}
                </p>
              </div>
            </div>

            <StatusBadge status={client.status} />
          </div>

          {/* Contact information */}
          <div className="mt-5 space-y-3 border-t border-gray-100 pt-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Users size={15} className="shrink-0 text-gray-400" />
              <span className="truncate">
                {client.contactPerson || "No contact person"}
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Mail size={15} className="shrink-0 text-gray-400" />
              <span className="truncate">
                {client.email || "No email available"}
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin size={15} className="shrink-0 text-gray-400" />
              <span className="truncate">
                {client.location || "Location not specified"}
              </span>
            </div>
          </div>

          {/* Client statistics */}
          <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-gray-50 p-3">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <BriefcaseBusiness size={13} />
                Projects
              </div>
              <p className="mt-1 text-lg font-semibold text-gray-900">
                {clientProjects.length}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <CalendarDays size={13} />
                Outstanding
              </div>
              <p className="mt-1 text-base font-semibold text-gray-900">
                {formatCurrency(outstanding)}
              </p>
            </div>
          </div>

          {/* Account owner */}
          <div className="mt-4 flex items-center justify-between gap-2">
            <div>
              <p className="text-xs text-gray-400">Account owner</p>
              <p className="mt-1 text-sm font-medium text-gray-700">
                {client.accountOwner || "Unassigned"}
              </p>
            </div>

            {client.website && (
              <a
                href={
                  client.website.startsWith("http")
                    ? client.website
                    : `https://${client.website}`
                }
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-indigo-600"
              >
                Website <Globe size={13} />
              </a>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 bg-gray-50 px-5 py-3">
          <span className="text-xs text-gray-400">
            Client ID: {client.id}
          </span>

          <Link
            to={`/clients/${client.id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View details <ArrowUpRight size={14} />
          </Link>
        </div>
      </Card>
    );
  };

  const ClientRow = ({ client }) => {
    const clientProjects = getClientProjects(client.id);
    const outstanding = getClientOutstanding(client.id);

    return (
      <tr className="border-b border-gray-100 transition hover:bg-gray-50">
        <td className="px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-xs font-semibold text-indigo-700">
              {client.initials}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">
                {client.name}
              </p>
              <p className="mt-1 text-xs text-gray-400">
                {client.id}
              </p>
            </div>
          </div>
        </td>

        <td className="px-5 py-4">
          <div>
            <p className="text-sm text-gray-700">
              {client.contactPerson}
            </p>
            <p className="mt-1 text-xs text-gray-400">
              {client.email}
            </p>
          </div>
        </td>

        <td className="px-5 py-4 text-sm text-gray-600">
          {client.industry}
        </td>

        <td className="px-5 py-4">
          <StatusBadge status={client.status} />
        </td>

        <td className="px-5 py-4 text-sm text-gray-600">
          {clientProjects.length}
        </td>

        <td className="px-5 py-4 text-sm font-medium text-gray-700">
          {formatCurrency(outstanding)}
        </td>

        <td className="px-5 py-4 text-right">
          <Link
            to={`/clients/${client.id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View <ArrowUpRight size={14} />
          </Link>
        </td>
      </tr>
    );
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Users size={15} />
            <span>Workspace</span>
            <span>/</span>
            <span className="text-gray-600">Clients</span>
          </div>

          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-gray-900">
            Clients
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage relationships, track accounts, and stay connected with clients.
          </p>
        </div>

        <Button
          icon={Plus}
          onClick={() =>
            alert("New client creation can be connected to a form next.")
          }
        >
          Add Client
        </Button>
      </section>

      {/* Summary */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card padding="md">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Total clients</span>
            <Users size={18} className="text-indigo-500" />
          </div>
          <p className="mt-3 text-2xl font-semibold text-gray-900">
            {clients.length}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            All registered accounts
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Active clients</span>
            <Building2 size={18} className="text-emerald-500" />
          </div>
          <p className="mt-3 text-2xl font-semibold text-gray-900">
            {activeClients.length}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Currently engaged accounts
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Total projects</span>
            <BriefcaseBusiness size={18} className="text-blue-500" />
          </div>
          <p className="mt-3 text-2xl font-semibold text-gray-900">
            {totalProjects}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Across all client accounts
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Industries</span>
            <Building2 size={18} className="text-amber-500" />
          </div>
          <p className="mt-3 text-2xl font-semibold text-gray-900">
            {industries.length}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Different business sectors
          </p>
        </Card>
      </section>

      {/* Search and filters */}
      <Card padding="md">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
            <div className="w-full lg:max-w-sm">
              <Input
                placeholder="Search clients, contacts, industries..."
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

              <div className="flex items-center rounded-lg border border-gray-200 p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`rounded-md p-2 ${
                    viewMode === "grid"
                      ? "bg-indigo-50 text-indigo-600"
                      : "text-gray-400 hover:text-gray-700"
                  }`}
                  aria-label="Grid view"
                >
                  <LayoutGrid size={17} />
                </button>

                <button
                  onClick={() => setViewMode("list")}
                  className={`rounded-md p-2 ${
                    viewMode === "list"
                      ? "bg-indigo-50 text-indigo-600"
                      : "text-gray-400 hover:text-gray-700"
                  }`}
                  aria-label="List view"
                >
                  <List size={17} />
                </button>
              </div>
            </div>
          </div>

          {showFilters && (
            <div className="flex flex-wrap items-center gap-3 border-t border-gray-100 pt-4">
              <label className="text-xs font-medium text-gray-500">
                Industry
              </label>

              <select
                value={industryFilter}
                onChange={(event) =>
                  setIndustryFilter(event.target.value)
                }
                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-indigo-400"
              >
                <option value="All">All industries</option>
                {industries.map((industry) => (
                  <option key={industry} value={industry}>
                    {industry}
                  </option>
                ))}
              </select>

              <button
                onClick={() => {
                  setSearchTerm("");
                  setActiveTab("All");
                  setIndustryFilter("All");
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

      {/* Results */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-gray-900">
            All clients
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Showing {filteredClients.length} of {clients.length} clients
          </p>
        </div>
      </div>

      {filteredClients.length === 0 ? (
        <Card>
          <EmptyState
            icon={Users}
            title="No clients found"
            description="Try adjusting your search or filters to find the client you're looking for."
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("");
                  setActiveTab("All");
                  setIndustryFilter("All");
                }}
              >
                Clear filters
              </Button>
            }
          />
        </Card>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredClients.map((client) => (
            <ClientCard key={client.id} client={client} />
          ))}
        </div>
      ) : (
        <Card padding="none">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead className="border-b border-gray-100 bg-gray-50">
                <tr>
                  {[
                    "Client",
                    "Contact",
                    "Industry",
                    "Status",
                    "Projects",
                    "Outstanding",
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
                {filteredClients.map((client) => (
                  <ClientRow key={client.id} client={client} />
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Clients;
