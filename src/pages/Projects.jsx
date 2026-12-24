import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Plus,
  BriefcaseBusiness,
  CalendarDays,
  ArrowUpRight,
  LayoutGrid,
  List,
  SlidersHorizontal,
  FolderKanban,
  Clock3,
  Users,
  CircleDollarSign,
  X,
} from "lucide-react";

import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Tabs from "../components/ui/Tabs";
import StatusBadge from "../components/ui/StatusBadge";
import EmptyState from "../components/ui/EmptyState";

import { projects } from "../data/projects";
import { clients } from "../data/clients";

import {
  formatCurrency,
  formatDate,
} from "../utils/status";

const Projects = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [priorityFilter, setPriorityFilter] = useState("All");

  const tabs = [
    { label: "All Projects", value: "All", count: projects.length },
    {
      label: "In Progress",
      value: "In Progress",
      count: projects.filter((p) => p.status === "In Progress").length,
    },
    {
      label: "Waiting on Client",
      value: "Waiting on Client",
      count: projects.filter((p) => p.status === "Waiting on Client").length,
    },
    {
      label: "Completed",
      value: "Completed",
      count: projects.filter((p) => p.status === "Completed").length,
    },
  ];

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesTab =
        activeTab === "All" || project.status === activeTab;

      const matchesSearch = [
        project.name,
        project.client,
        project.owner,
        project.category,
        project.id,
      ]
        .filter(Boolean)
        .some((value) =>
          value.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesPriority =
        priorityFilter === "All" ||
        project.priority === priorityFilter;

      return matchesTab && matchesSearch && matchesPriority;
    });
  }, [searchTerm, activeTab, priorityFilter]);

  const activeProjects = projects.filter(
    (project) => project.status !== "Completed"
  );

  const completedProjects = projects.filter(
    (project) => project.status === "Completed"
  );

  const totalBudget = projects.reduce(
    (sum, project) => sum + Number(project.budget || 0),
    0
  );

  const getClient = (clientId) =>
    clients.find((client) => client.id === clientId);

  const getPriorityStyle = (priority) => {
    const styles = {
      High: "bg-red-50 text-red-700",
      Medium: "bg-amber-50 text-amber-700",
      Low: "bg-gray-100 text-gray-600",
    };

    return styles[priority] || "bg-gray-100 text-gray-600";
  };

  const ProjectCard = ({ project }) => {
    const client = getClient(project.clientId);

    return (
      <Card
        className="group transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-sm"
        padding="none"
      >
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <FolderKanban size={19} />
            </div>

            <StatusBadge status={project.status} />
          </div>

          <div className="mt-4">
            <p className="text-xs font-medium text-gray-400">
              {project.id}
            </p>
            <h3 className="mt-1 text-base font-semibold text-gray-900 transition group-hover:text-indigo-600">
              {project.name}
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {project.client}
            </p>
            {project.description && (
              <p className="mt-3 line-clamp-2 text-sm leading-5 text-gray-500">
                {project.description}
              </p>
            )}
          </div>

          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs text-gray-500">
                Project progress
              </span>
              <span className="text-xs font-semibold text-gray-700">
                {project.progress || 0}%
              </span>
            </div>

            <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-indigo-500 transition-all"
                style={{
                  width: `${Math.min(
                    100,
                    Math.max(0, project.progress || 0)
                  )}%`,
                }}
              />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4">
            <div>
              <p className="text-xs text-gray-400">Budget</p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                {formatCurrency(project.budget)}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">Due date</p>
              <p className="mt-1 flex items-center gap-1 text-sm font-medium text-gray-700">
                <CalendarDays size={13} className="text-gray-400" />
                {formatDate(project.dueDate)}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
            <div className="flex min-w-0 items-center gap-2">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-semibold text-gray-600">
                {client?.initials || "CL"}
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-gray-700">
                  {project.owner}
                </p>
                <p className="text-xs text-gray-400">Project owner</p>
              </div>
            </div>

            <span
              className={`rounded-md px-2 py-1 text-xs font-medium ${getPriorityStyle(
                project.priority
              )}`}
            >
              {project.priority || "Normal"}
            </span>
          </div>
        </div>

        {project.nextTask && (
          <div className="border-t border-gray-100 bg-gray-50 px-5 py-3">
            <p className="text-xs text-gray-400">Next task</p>
            <p className="mt-1 truncate text-xs font-medium text-gray-700">
              {project.nextTask}
            </p>
          </div>
        )}
      </Card>
    );
  };

  const ProjectRow = ({ project }) => {
    const client = getClient(project.clientId);

    return (
      <tr className="border-b border-gray-100 transition hover:bg-gray-50">
        <td className="px-5 py-4">
          <div>
            <p className="text-sm font-semibold text-gray-800">
              {project.name}
            </p>
            <p className="mt-1 text-xs text-gray-400">
              {project.id}
            </p>
          </div>
        </td>

        <td className="px-5 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 text-xs font-semibold text-gray-600">
              {client?.initials || "CL"}
            </div>
            <span className="text-sm text-gray-600">
              {project.client}
            </span>
          </div>
        </td>

        <td className="px-5 py-4">
          <StatusBadge status={project.status} />
        </td>

        <td className="min-w-36 px-5 py-4">
          <div className="flex items-center gap-2">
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
            <span className="text-xs text-gray-500">
              {project.progress || 0}%
            </span>
          </div>
        </td>

        <td className="px-5 py-4 text-sm text-gray-600">
          {project.owner}
        </td>

        <td className="px-5 py-4 text-sm font-medium text-gray-700">
          {formatDate(project.dueDate)}
        </td>

        <td className="px-5 py-4 text-right">
          <Link
            to={`/clients/${project.clientId}`}
            className="inline-flex items-center justify-center text-gray-400 hover:text-indigo-600"
            aria-label={`Open ${project.client} details`}
          >
            <ArrowUpRight size={17} />
          </Link>
        </td>
      </tr>
    );
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <BriefcaseBusiness size={15} />
            <span>Workspace</span>
            <span>/</span>
            <span className="text-gray-600">Projects</span>
          </div>

          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-gray-900">
            Projects
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage projects, track progress, and stay on top of delivery.
          </p>
        </div>

        <Button
          onClick={() =>
            alert("New project creation can be connected to a form next.")
          }
          icon={Plus}
        >
          New Project
        </Button>
      </section>

      {/* Summary cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card padding="md">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Total projects</span>
            <FolderKanban size={18} className="text-indigo-500" />
          </div>
          <p className="mt-3 text-2xl font-semibold text-gray-900">
            {projects.length}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Across all clients
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Active projects</span>
            <Clock3 size={18} className="text-blue-500" />
          </div>
          <p className="mt-3 text-2xl font-semibold text-gray-900">
            {activeProjects.length}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Currently in progress
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Completed</span>
            <BriefcaseBusiness size={18} className="text-emerald-500" />
          </div>
          <p className="mt-3 text-2xl font-semibold text-gray-900">
            {completedProjects.length}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Successfully delivered
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Total budget</span>
            <CircleDollarSign size={18} className="text-amber-500" />
          </div>
          <p className="mt-3 text-2xl font-semibold text-gray-900">
            {formatCurrency(totalBudget)}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Combined project budgets
          </p>
        </Card>
      </section>

      {/* Project filters */}
      <Card padding="md">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
            <div className="w-full lg:max-w-sm">
              <Input
                placeholder="Search projects, clients, owners..."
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
                size="md"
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
                Priority
              </label>

              <select
                value={priorityFilter}
                onChange={(event) =>
                  setPriorityFilter(event.target.value)
                }
                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-indigo-400"
              >
                <option value="All">All priorities</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>

              <button
                onClick={() => {
                  setPriorityFilter("All");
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

      {/* Results heading */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-gray-900">
            All projects
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Showing {filteredProjects.length} of {projects.length} projects
          </p>
        </div>
      </div>

      {/* Project results */}
      {filteredProjects.length === 0 ? (
        <Card>
          <EmptyState
            icon={FolderKanban}
            title="No projects found"
            description="Try changing your search or filters to find the project you're looking for."
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("");
                  setActiveTab("All");
                  setPriorityFilter("All");
                }}
              >
                Clear filters
              </Button>
            }
          />
        </Card>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <Card padding="none">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="border-b border-gray-100 bg-gray-50">
                <tr>
                  {[
                    "Project",
                    "Client",
                    "Status",
                    "Progress",
                    "Owner",
                    "Due date",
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
                {filteredProjects.map((project) => (
                  <ProjectRow
                    key={project.id}
                    project={project}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Projects;
