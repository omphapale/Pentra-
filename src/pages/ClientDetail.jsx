import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Globe,
  CalendarDays,
  MessageSquare,
  BriefcaseBusiness,
  Wallet,
  Users,
  TrendingUp,
  Clock3,
  CheckCircle2,
  AlertCircle,
  FileText,
  UserRound,
  Building2,
  ExternalLink,
  CircleDollarSign,
  ChevronRight,
} from "lucide-react";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import StatusBadge from "../components/ui/StatusBadge";
import EmptyState from "../components/ui/EmptyState";

import { clients } from "../data/clients";
import { projects } from "../data/projects";
import { invoices } from "../data/finance";
import { candidates } from "../data/hiring";
import { opportunities } from "../data/sales";

import { formatCurrency, formatDate } from "../utils/status";

const ClientDetail = () => {
  const { clientId } = useParams();

  const client = clients.find((item) => item.id === clientId);

  if (!client) {
    return (
      <div className="space-y-5">
        <Link
          to="/clients"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-indigo-600"
        >
          <ArrowLeft size={16} />
          Back to clients
        </Link>

        <Card>
          <EmptyState
            icon={Users}
            title="Client not found"
            description="This client may have been removed or the client ID is incorrect."
            action={
              <Link to="/clients">
                <Button variant="outline">Return to clients</Button>
              </Link>
            }
          />
        </Card>
      </div>
    );
  }

  const clientProjects = projects.filter(
    (project) => project.clientId === client.id
  );

  const clientInvoices = invoices.filter(
    (invoice) => invoice.clientId === client.id
  );

  const clientCandidates = candidates.filter(
    (candidate) => candidate.clientId === client.id
  );

  const clientOpportunities = opportunities.filter(
    (opportunity) => opportunity.clientId === client.id
  );

  const activeProjects = clientProjects.filter(
    (project) => project.status !== "Completed"
  );

  const completedProjects = clientProjects.filter(
    (project) => project.status === "Completed"
  );

  const overdueInvoices = clientInvoices.filter(
    (invoice) => invoice.status === "Overdue"
  );

  const pendingInvoices = clientInvoices.filter(
    (invoice) => ["Pending", "Overdue"].includes(invoice.status)
  );

  const outstandingAmount = pendingInvoices.reduce(
    (total, invoice) => total + Number(invoice.amount || 0),
    0
  );

  const totalInvoiced = clientInvoices.reduce(
    (total, invoice) => total + Number(invoice.amount || 0),
    0
  );

  const totalOpportunityValue = clientOpportunities.reduce(
    (total, opportunity) =>
      total + Number(opportunity.value || opportunity.amount || 0),
    0
  );

  const initials =
    client.initials ||
    client.name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2);

  const lastMessage = client.lastMessage;

  const getPriorityStyle = (priority) => {
    const styles = {
      High: "bg-red-50 text-red-700",
      Medium: "bg-amber-50 text-amber-700",
      Low: "bg-gray-100 text-gray-600",
    };

    return styles[priority] || "bg-gray-100 text-gray-600";
  };

  const SectionHeading = ({ title, subtitle, icon: Icon, action }) => (
    <div className="mb-4 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Icon size={17} />
          </div>
        )}

        <div>
          <h2 className="text-base font-semibold text-gray-900">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-xs text-gray-500">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {action}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-sm text-gray-400">
        <Link to="/clients" className="hover:text-indigo-600">
          Clients
        </Link>
        <ChevronRight size={14} />
        <span className="font-medium text-gray-700">{client.name}</span>
      </div>

      {/* Client profile header */}
      <Card padding="lg">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
          <div className="flex min-w-0 items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-xl font-semibold text-indigo-700">
              {initials}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
                  {client.name}
                </h1>
                <StatusBadge status={client.status} />
              </div>

              <p className="mt-1 text-sm text-gray-500">
                {client.industry || "Industry not specified"} · {client.id}
              </p>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">
                {client.contactPerson && (
                  <span className="flex items-center gap-2">
                    <UserRound size={15} />
                    {client.contactPerson}
                  </span>
                )}

                {client.location && (
                  <span className="flex items-center gap-2">
                    <MapPin size={15} />
                    {client.location}
                  </span>
                )}

                {client.email && (
                  <a
                    href={`mailto:${client.email}`}
                    className="flex items-center gap-2 hover:text-indigo-600"
                  >
                    <Mail size={15} />
                    {client.email}
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {client.email && (
              <a href={`mailto:${client.email}`}>
                <Button variant="outline" icon={Mail}>
                  Email
                </Button>
              </a>
            )}

            {client.phone && (
              <a href={`tel:${client.phone}`}>
                <Button variant="outline" icon={Phone}>
                  Call
                </Button>
              </a>
            )}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-gray-100 pt-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs text-gray-400">Account owner</p>
            <p className="mt-1 text-sm font-semibold text-gray-800">
              {client.accountOwner || "Unassigned"}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-400">Client since</p>
            <p className="mt-1 text-sm font-semibold text-gray-800">
              {formatDate(client.joinedDate)}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-400">Last contact</p>
            <p className="mt-1 text-sm font-semibold text-gray-800">
              {client.lastContact || "No contact recorded"}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-400">Next meeting</p>
            <p className="mt-1 text-sm font-semibold text-gray-800">
              {client.nextMeeting
                ? formatDate(client.nextMeeting)
                : "Not scheduled"}
            </p>
          </div>
        </div>
      </Card>

      {/* Latest client message - deliberately near the top */}
      <Card padding="lg">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <SectionHeading
            title="Latest client message"
            subtitle="Most recent communication from this account"
            icon={MessageSquare}
          />

          <span className="w-fit rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
            Needs review
          </span>
        </div>

        {lastMessage ? (
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                {initials}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {client.contactPerson || client.name}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-400">
                      {client.name}
                    </p>
                  </div>

                  <span className="text-xs text-gray-400">
                    {client.messageDate || client.lastContact}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-7 text-gray-700">
                  “{lastMessage}”
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-3">
                  <span className="text-xs text-amber-700">
                    <Clock3
                      size={13}
                      className="mr-1 inline"
                    />
                    Follow-up may be required
                  </span>

                  {client.email && (
                    <a
                      href={`mailto:${client.email}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                    >
                      Reply to client <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <EmptyState
            icon={MessageSquare}
            title="No messages yet"
            description="Client communication will appear here when available."
          />
        )}
      </Card>

      {/* Account overview */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card padding="md">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Total projects</span>
            <BriefcaseBusiness size={18} className="text-indigo-500" />
          </div>
          <p className="mt-3 text-2xl font-semibold text-gray-900">
            {clientProjects.length}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            {activeProjects.length} active · {completedProjects.length} completed
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Outstanding</span>
            <Wallet size={18} className="text-amber-500" />
          </div>
          <p className="mt-3 text-2xl font-semibold text-gray-900">
            {formatCurrency(outstandingAmount)}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            {pendingInvoices.length} pending invoices
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Candidates</span>
            <Users size={18} className="text-blue-500" />
          </div>
          <p className="mt-3 text-2xl font-semibold text-gray-900">
            {clientCandidates.length}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Linked hiring candidates
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Sales pipeline</span>
            <TrendingUp size={18} className="text-emerald-500" />
          </div>
          <p className="mt-3 text-2xl font-semibold text-gray-900">
            {formatCurrency(totalOpportunityValue)}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            {clientOpportunities.length} opportunities
          </p>
        </Card>
      </section>

      {/* Projects */}
      <Card padding="lg">
        <SectionHeading
          title="Projects"
          subtitle="All projects associated with this client"
          icon={BriefcaseBusiness}
          action={
            <Link
              to="/projects"
              className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
            >
              View all <ArrowUpRight size={14} />
            </Link>
          }
        />

        {clientProjects.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {clientProjects.map((project) => (
              <div
                key={project.id}
                className="py-4 first:pt-1 last:pb-1"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      {project.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {project.id} · {project.category}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={project.status} />
                    <span
                      className={`rounded-md px-2 py-1 text-xs font-medium ${getPriorityStyle(
                        project.priority
                      )}`}
                    >
                      {project.priority}
                    </span>
                  </div>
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
                  <span className="text-xs font-medium text-gray-500">
                    {project.progress || 0}%
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-gray-400">
                  <span>
                    Owner: {project.owner || "Unassigned"}
                  </span>
                  <span>
                    Due: {formatDate(project.dueDate)}
                  </span>
                </div>

                {project.pendingApproval && (
                  <div className="mt-3 flex items-center gap-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-700">
                    <AlertCircle size={15} />
                    Client approval is pending for this project.
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={BriefcaseBusiness}
            title="No projects linked"
            description="Projects associated with this client will appear here."
          />
        )}
      </Card>

      {/* Finance and hiring */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {/* Finance */}
        <Card padding="lg">
          <SectionHeading
            title="Finance"
            subtitle="Invoices and payment status"
            icon={Wallet}
            action={
              <Link
                to="/finance"
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
              >
                View finance
              </Link>
            }
          />

          <div className="mb-5 rounded-xl bg-gray-50 p-4">
            <p className="text-xs text-gray-500">Total invoiced</p>
            <p className="mt-1 text-2xl font-semibold text-gray-900">
              {formatCurrency(totalInvoiced)}
            </p>
            <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
              <span>Outstanding balance</span>
              <span className="font-semibold text-red-600">
                {formatCurrency(outstandingAmount)}
              </span>
            </div>
          </div>

          {clientInvoices.length > 0 ? (
            <div className="space-y-3">
              {clientInvoices.map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3 last:border-0 last:pb-0"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-500">
                      <FileText size={16} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-800">
                        {invoice.id}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        Due {formatDate(invoice.dueDate)}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-sm font-semibold text-gray-800">
                      {formatCurrency(invoice.amount)}
                    </p>
                    <div className="mt-1">
                      <StatusBadge status={invoice.status} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={FileText}
              title="No invoices"
              description="Invoices for this account will appear here."
            />
          )}

          {overdueInvoices.length > 0 && (
            <div className="mt-5 flex items-start gap-2 rounded-lg border border-red-100 bg-red-50 p-3">
              <AlertCircle size={16} className="mt-0.5 text-red-500" />
              <div>
                <p className="text-xs font-semibold text-red-700">
                  Payment follow-up required
                </p>
                <p className="mt-1 text-xs text-red-600">
                  {overdueInvoices.length} overdue invoice
                  {overdueInvoices.length > 1 ? "s" : ""} totaling{" "}
                  {formatCurrency(
                    overdueInvoices.reduce(
                      (sum, invoice) =>
                        sum + Number(invoice.amount || 0),
                      0
                    )
                  )}
                  .
                </p>
              </div>
            </div>
          )}
        </Card>

        {/* Hiring */}
        <Card padding="lg">
          <SectionHeading
            title="Hiring"
            subtitle="Candidates associated with this account"
            icon={Users}
            action={
              <Link
                to="/hiring"
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
              >
                View hiring
              </Link>
            }
          />

          {clientCandidates.length > 0 ? (
            <div className="space-y-4">
              {clientCandidates.map((candidate) => (
                <div
                  key={candidate.id}
                  className="flex items-center justify-between gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-semibold text-indigo-700">
                      {candidate.name
                        .split(" ")
                        .map((word) => word[0])
                        .join("")
                        .slice(0, 2)}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-gray-800">
                        {candidate.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {candidate.role}
                      </p>
                    </div>
                  </div>

                  <StatusBadge status={candidate.status} />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Users}
              title="No linked candidates"
              description="Hiring candidates associated with this client will appear here."
            />
          )}
        </Card>
      </section>

      {/* Sales opportunities */}
      <Card padding="lg">
        <SectionHeading
          title="Sales opportunities"
          subtitle="Business opportunities and potential revenue"
          icon={TrendingUp}
          action={
            <Link
              to="/sales"
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
            >
              View sales <ArrowUpRight size={14} />
            </Link>
          }
        />

        {clientOpportunities.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {clientOpportunities.map((opportunity) => (
              <div
                key={opportunity.id}
                className="rounded-xl border border-gray-100 p-4 transition hover:border-indigo-200"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-800">
                      {opportunity.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {opportunity.id}
                    </p>
                  </div>

                  <StatusBadge status={opportunity.status} />
                </div>

                <p className="mt-4 text-xl font-semibold text-gray-900">
                  {formatCurrency(
                    opportunity.value || opportunity.amount || 0
                  )}
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  Opportunity value
                </p>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={TrendingUp}
            title="No sales opportunities"
            description="New business opportunities for this client will appear here."
          />
        )}
      </Card>

      {/* Client notes and contact */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card padding="lg">
          <SectionHeading
            title="Account notes"
            subtitle="Internal account information"
            icon={FileText}
          />

          <p className="text-sm leading-7 text-gray-600">
            {client.notes || "No internal notes have been added for this account."}
          </p>
        </Card>

        <Card padding="lg">
          <SectionHeading
            title="Contact information"
            subtitle="Client communication details"
            icon={Building2}
          />

          <div className="space-y-4">
            {client.contactPerson && (
              <div className="flex items-center gap-3">
                <UserRound size={17} className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">Contact person</p>
                  <p className="mt-1 text-sm font-medium text-gray-800">
                    {client.contactPerson}
                  </p>
                </div>
              </div>
            )}

            {client.email && (
              <div className="flex items-center gap-3">
                <Mail size={17} className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">Email</p>
                  <a
                    href={`mailto:${client.email}`}
                    className="mt-1 block text-sm font-medium text-indigo-600 hover:underline"
                  >
                    {client.email}
                  </a>
                </div>
              </div>
            )}

            {client.phone && (
              <div className="flex items-center gap-3">
                <Phone size={17} className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">Phone</p>
                  <a
                    href={`tel:${client.phone}`}
                    className="mt-1 block text-sm font-medium text-gray-800"
                  >
                    {client.phone}
                  </a>
                </div>
              </div>
            )}

            {client.website && (
              <div className="flex items-center gap-3">
                <Globe size={17} className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">Website</p>
                  <a
                    href={
                      client.website.startsWith("http")
                        ? client.website
                        : `https://${client.website}`
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 flex items-center gap-1 text-sm font-medium text-indigo-600 hover:underline"
                  >
                    {client.website}
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            )}
          </div>
        </Card>
      </section>

      {/* Back navigation */}
      <div className="border-t border-gray-200 pt-5">
        <Link
          to="/clients"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-indigo-600"
        >
          <ArrowLeft size={16} />
          Back to all clients
        </Link>
      </div>
    </div>
  );
};

export default ClientDetail;
