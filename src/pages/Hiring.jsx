
import React, { useMemo, useState } from "react";
import {
  Users,
  UserRoundCheck,
  UserSearch,
  CalendarDays,
  Search,
  Plus,
  ArrowUpRight,
  BriefcaseBusiness,
  Clock3,
  Mail,
  MoreHorizontal,
  SlidersHorizontal,
  X,
} from "lucide-react";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Tabs from "../components/ui/Tabs";
import StatusBadge from "../components/ui/StatusBadge";
import EmptyState from "../components/ui/EmptyState";

import { candidates, hiringSummary } from "../data/hiring";
import { clients } from "../data/clients";
import { projects } from "../data/projects";

const Hiring = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [selectedRole, setSelectedRole] = useState("All");

  const tabs = [
    { label: "All", value: "All", count: candidates.length },
    {
      label: "Screening",
      value: "Screening",
      count: candidates.filter((c) => c.status === "Screening").length,
    },
    {
      label: "Shortlisted",
      value: "Shortlisted",
      count: candidates.filter((c) => c.status === "Shortlisted").length,
    },
    {
      label: "Interview",
      value: "Interview",
      count: candidates.filter((c) => c.status === "Interview").length,
    },
    {
      label: "Hired",
      value: "Hired",
      count: candidates.filter((c) => c.status === "Hired").length,
    },
  ];

  const roles = [
    "All",
    ...new Set(candidates.map((candidate) => candidate.role).filter(Boolean)),
  ];

  const filteredCandidates = useMemo(() => {
    return candidates.filter((candidate) => {
      const client = clients.find(
        (item) => item.id === candidate.clientId
      );

      const project = projects.find(
        (item) => item.id === candidate.projectId
      );

      const matchesSearch = [
        candidate.name,
        candidate.role,
        candidate.id,
        client?.name,
        project?.name,
      ]
        .filter(Boolean)
        .some((value) =>
          value.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesStatus =
        activeTab === "All" || candidate.status === activeTab;

      const matchesRole =
        selectedRole === "All" || candidate.role === selectedRole;

      return matchesSearch && matchesStatus && matchesRole;
    });
  }, [searchTerm, activeTab, selectedRole]);

  const getInitials = (name = "") =>
    name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const getCandidateClient = (candidate) =>
    clients.find((client) => client.id === candidate.clientId);

  const getCandidateProject = (candidate) =>
    projects.find((project) => project.id === candidate.projectId);

  const getStatusCount = (status) =>
    candidates.filter((candidate) => candidate.status === status).length;

  const handleAddCandidate = () => {
    alert("Add Candidate functionality can be connected to the hiring form.");
  };

  const handleCandidateAction = (candidate) => {
    alert(`Candidate: ${candidate.name}\nStatus: ${candidate.status}`);
  };

  return (
    <div className="space-y-7 pb-10">
      {/* Page heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-1 flex items-center gap-2 text-sm text-slate-500">
            <span>Business</span>
            <span>/</span>
            <span className="text-slate-700">Hiring</span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Hiring
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage candidates, track hiring progress, and connect talent to projects.
          </p>
        </div>

        <Button onClick={handleAddCandidate}>
          <Plus size={16} className="mr-2" />
          Add Candidate
        </Button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Candidates"
          value={hiringSummary?.totalCandidates ?? candidates.length}
          subtitle="Across all hiring stages"
          icon={Users}
          iconBg="bg-indigo-50"
          iconColor="text-indigo-600"
        />

        <SummaryCard
          title="Shortlisted"
          value={getStatusCount("Shortlisted")}
          subtitle="Ready for next stage"
          icon={UserRoundCheck}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
        />

        <SummaryCard
          title="In Interview"
          value={getStatusCount("Interview")}
          subtitle="Currently interviewing"
          icon={CalendarDays}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
        />

        <SummaryCard
          title="Open Screening"
          value={getStatusCount("Screening")}
          subtitle="Awaiting evaluation"
          icon={UserSearch}
          iconBg="bg-amber-50"
          iconColor="text-amber-600"
        />
      </div>

      {/* Hiring pipeline */}
      <Card
        title="Hiring pipeline"
        subtitle="Candidate distribution across hiring stages"
      >
        <div className="grid grid-cols-2 gap-3 pt-2 lg:grid-cols-4">
          {[
            {
              label: "Screening",
              count: getStatusCount("Screening"),
              color: "bg-amber-400",
              text: "text-amber-700",
              bg: "bg-amber-50",
            },
            {
              label: "Shortlisted",
              count: getStatusCount("Shortlisted"),
              color: "bg-indigo-500",
              text: "text-indigo-700",
              bg: "bg-indigo-50",
            },
            {
              label: "Interview",
              count: getStatusCount("Interview"),
              color: "bg-blue-500",
              text: "text-blue-700",
              bg: "bg-blue-50",
            },
            {
              label: "Hired",
              count: getStatusCount("Hired"),
              color: "bg-emerald-500",
              text: "text-emerald-700",
              bg: "bg-emerald-50",
            },
          ].map((stage) => (
            <div
              key={stage.label}
              className={`${stage.bg} rounded-xl p-4`}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className={`text-sm font-medium ${stage.text}`}>
                  {stage.label}
                </span>
                <span className={`h-2 w-2 rounded-full ${stage.color}`} />
              </div>

              <p className="text-2xl font-semibold text-slate-900">
                {stage.count}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {stage.count === 1 ? "Candidate" : "Candidates"}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Candidate list */}
      <Card padding="md">
        <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Candidates
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              View and manage your candidate pipeline.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="w-full sm:w-64">
              <Input
                placeholder="Search candidates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={Search}
              />
            </div>

            <div className="relative">
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 pr-8 text-sm text-slate-700 outline-none focus:border-indigo-400 sm:w-48"
              >
                {roles.map((role) => (
                  <option key={role} value={role}>
                    {role === "All" ? "All roles" : role}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mb-5 overflow-x-auto">
          <Tabs
            tabs={tabs}
            activeTab={activeTab}
            onChange={setActiveTab}
          />
        </div>

        {filteredCandidates.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No candidates found"
            description="Try changing your search or filters to find candidates."
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchTerm("");
                  setActiveTab("All");
                  setSelectedRole("All");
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
                  <th className="px-3 py-3">Candidate</th>
                  <th className="px-3 py-3">Position</th>
                  <th className="px-3 py-3">Client / Project</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-3 py-3">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredCandidates.map((candidate) => {
                  const client = getCandidateClient(candidate);
                  const project = getCandidateProject(candidate);

                  return (
                    <tr
                      key={candidate.id}
                      className="transition-colors hover:bg-slate-50/70"
                    >
                      <td className="px-3 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-semibold text-indigo-700">
                            {getInitials(candidate.name)}
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-slate-800">
                              {candidate.name}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-400">
                              {candidate.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-3 py-4">
                        <p className="text-sm font-medium text-slate-700">
                          {candidate.role}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          Open position
                        </p>
                      </td>

                      <td className="px-3 py-4">
                        <p className="text-sm font-medium text-slate-700">
                          {client?.name || "Internal hiring"}
                        </p>
                        <p className="mt-1 max-w-48 truncate text-xs text-slate-400">
                          {project?.name || "No project linked"}
                        </p>
                      </td>

                      <td className="px-3 py-4">
                        <StatusBadge status={candidate.status} />
                      </td>

                      <td className="px-3 py-4">
                        <button
                          onClick={() => handleCandidateAction(candidate)}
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
            Showing {filteredCandidates.length} of {candidates.length} candidates
          </span>
          <span>Updated from your hiring workspace</span>
        </div>
      </Card>

      {/* Hiring insights */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card
          title="Hiring activity"
          subtitle="A quick overview of your recruitment workload"
        >
          <div className="space-y-4 pt-2">
            <InsightRow
              icon={UserSearch}
              label="Candidates in screening"
              value={getStatusCount("Screening")}
            />
            <InsightRow
              icon={UserRoundCheck}
              label="Candidates shortlisted"
              value={getStatusCount("Shortlisted")}
            />
            <InsightRow
              icon={CalendarDays}
              label="Interviews in progress"
              value={getStatusCount("Interview")}
            />
            <InsightRow
              icon={CheckCircle2Icon}
              label="Successfully hired"
              value={getStatusCount("Hired")}
            />
          </div>
        </Card>

        <Card
          title="Hiring workspace"
          subtitle="Keep recruitment connected to client delivery"
        >
          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                <BriefcaseBusiness size={18} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-800">
                  Project-linked hiring
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Connect candidates with the projects and clients they are being considered for.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                <Users size={18} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-800">
                  Centralized candidate records
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Keep candidate status and recruitment progress visible in one place.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
                <Clock3 size={18} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-800">
                  Track the next hiring step
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Identify candidates who need screening, interviews, or a final decision.
                </p>
              </div>
            </div>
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

const InsightRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
        <Icon size={16} />
      </div>
      <span className="text-sm text-slate-600">{label}</span>
    </div>
    <span className="text-sm font-semibold text-slate-900">{value}</span>
  </div>
);

const CheckCircle2Icon = ({ size = 18 }) => (
  <UserRoundCheck size={size} />
);

export default Hiring;
