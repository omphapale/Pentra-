
import React, { useState } from "react";
import {
  Palette,
  Type,
  MousePointer2,
  LayoutGrid,
  CircleDot,
  CheckCircle2,
  Info,
  AlertTriangle,
  XCircle,
  Inbox,
  Layers3,
  Component,
} from "lucide-react";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Tabs from "../components/ui/Tabs";
import StatusBadge from "../components/ui/StatusBadge";
import EmptyState from "../components/ui/EmptyState";
import Alert from "../components/ui/Alert";

const DesignSystem = () => {
  const [activeTab, setActiveTab] = useState("Overview");
  const [inputValue, setInputValue] = useState("");
  const [emailValue, setEmailValue] = useState("");
  const [showAlert, setShowAlert] = useState(true);

  const previewTabs = [
    { label: "Overview", value: "Overview" },
    { label: "Projects", value: "Projects", count: 5 },
    { label: "Clients", value: "Clients", count: 12 },
  ];

  const colors = [
    { name: "Primary", value: "#4F46E5", className: "bg-indigo-600" },
    { name: "Primary Light", value: "#EEF2FF", className: "bg-indigo-50" },
    { name: "Success", value: "#16A34A", className: "bg-green-600" },
    { name: "Warning", value: "#D97706", className: "bg-amber-600" },
    { name: "Danger", value: "#DC2626", className: "bg-red-600" },
    { name: "Info", value: "#2563EB", className: "bg-blue-600" },
    { name: "Heading", value: "#0F172A", className: "bg-slate-900" },
    { name: "Secondary Text", value: "#64748B", className: "bg-slate-500" },
    { name: "Border", value: "#E2E8F0", className: "bg-slate-200" },
    { name: "Surface", value: "#FFFFFF", className: "bg-white border border-slate-200" },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Page header */}
      <div>
        <div className="mb-1 flex items-center gap-2 text-sm text-slate-500">
          <span>Preferences</span>
          <span>/</span>
          <span className="text-slate-700">Design System</span>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Design System
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              A consistent visual language and reusable component library for PENTRA.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
            PENTRA UI Kit · v1.0
          </span>
        </div>
      </div>

      {/* Design system navigation */}
      <Card padding="md">
        <div className="flex flex-wrap gap-2">
          {[
            { label: "Foundations", icon: Palette },
            { label: "Typography", icon: Type },
            { label: "Components", icon: Component },
            { label: "Patterns", icon: LayoutGrid },
          ].map(({ label, icon: Icon }) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-700"
            >
              <Icon size={16} />
              {label}
            </a>
          ))}
        </div>
      </Card>

      {/* Brand foundations */}
      <section id="foundations" className="scroll-mt-24 space-y-4">
        <SectionHeading
          icon={Palette}
          title="Color palette"
          description="Core colors used throughout the PENTRA workspace."
        />

        <Card padding="md">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {colors.map((color) => (
              <div key={color.name} className="min-w-0">
                <div
                  className={`h-20 rounded-xl ${color.className}`}
                />
                <p className="mt-2 text-sm font-medium text-slate-800">
                  {color.name}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {color.value}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card title="Brand identity" subtitle="Primary workspace identity">
            <div className="rounded-xl bg-slate-950 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
                  <Layers3 size={23} />
                </div>
                <div>
                  <p className="text-xl font-bold tracking-tight text-white">
                    PENTRA
                  </p>
                  <p className="text-xs text-slate-400">
                    One workspace. Complete visibility.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card title="Surface and elevation" subtitle="Card and container treatments">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold text-slate-800">
                Workspace card
              </p>
              <p className="mt-1 text-xs text-slate-500">
                White surface with a subtle border and soft shadow.
              </p>
              <div className="mt-4 h-2 w-2/3 rounded-full bg-slate-100" />
              <div className="mt-2 h-2 w-1/2 rounded-full bg-slate-100" />
            </div>
          </Card>
        </div>
      </section>

      {/* Typography */}
      <section id="typography" className="scroll-mt-24 space-y-4">
        <SectionHeading
          icon={Type}
          title="Typography"
          description="Clear hierarchy for dashboards, tables, and workspace content."
        />

        <Card title="Type scale" subtitle="Inter font family">
          <div className="space-y-5">
            <TypeSample
              label="Page heading · 24px / Semibold"
              className="text-2xl font-semibold tracking-tight"
              sample="Workspace overview"
            />
            <TypeSample
              label="Section heading · 18px / Semibold"
              className="text-lg font-semibold"
              sample="Active projects"
            />
            <TypeSample
              label="Card heading · 16px / Semibold"
              className="text-base font-semibold"
              sample="Recent activity"
            />
            <TypeSample
              label="Body text · 14px / Regular"
              className="text-sm"
              sample="Manage your clients, projects, and business operations."
            />
            <TypeSample
              label="Supporting text · 12px / Regular"
              className="text-xs text-slate-500"
              sample="Last updated a few minutes ago"
            />
          </div>
        </Card>
      </section>

      {/* Buttons */}
      <section id="components" className="scroll-mt-24 space-y-4">
        <SectionHeading
          icon={MousePointer2}
          title="Buttons"
          description="Action hierarchy and button sizes."
        />

        <Card title="Button variants" subtitle="Use the right emphasis for each action">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary action</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Delete</Button>
          </div>

          <div className="my-5 border-t border-slate-100" />

          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Button sizes
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>

          <div className="my-5 border-t border-slate-100" />

          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Button states
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button disabled>Disabled</Button>
            <Button variant="outline" disabled>
              Unavailable
            </Button>
          </div>
        </Card>

        {/* Status badges */}
        <Card
          title="Status badges"
          subtitle="Always pair status colors with readable labels."
        >
          <div className="flex flex-wrap gap-3">
            {[
              "In Progress",
              "Waiting on Client",
              "Waiting on Us",
              "Completed",
              "Blocked",
              "Overdue",
              "Paid",
              "Pending",
              "Draft",
              "Shortlisted",
              "Interview",
              "Screening",
              "Hired",
              "Negotiation",
              "Proposal",
              "Qualified",
              "Discovery",
            ].map((status) => (
              <StatusBadge key={status} status={status} />
            ))}
          </div>
        </Card>

        {/* Inputs */}
        <Card
          title="Form elements"
          subtitle="Input fields, labels, and helper messages."
        >
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Input
              label="Project name"
              placeholder="Enter project name"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              helperText="Use a short, descriptive project name."
            />

            <Input
              label="Email address"
              type="email"
              placeholder="name@company.com"
              value={emailValue}
              onChange={(e) => setEmailValue(e.target.value)}
              helperText="We'll use this for workspace communication."
            />

            <Input
              label="Disabled field"
              placeholder="This field is disabled"
              disabled
            />

            <Input
              label="Required field"
              placeholder="Enter a value"
              required
            />
          </div>
        </Card>

        {/* Tabs */}
        <Card
          title="Tabs"
          subtitle="Switch between related views without leaving the page."
        >
          <Tabs
            tabs={previewTabs}
            activeTab={activeTab}
            onChange={setActiveTab}
          />

          <div className="mt-5 rounded-lg bg-slate-50 p-4">
            <p className="text-sm font-medium text-slate-800">
              Selected view: {activeTab}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              This is a live example of the reusable Tabs component.
            </p>
          </div>
        </Card>

        {/* Cards */}
        <Card title="Card component" subtitle="Reusable content containers">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card
              title="Active projects"
              subtitle="Current delivery workload"
              action={
                <span className="text-xs font-medium text-indigo-600">
                  View all
                </span>
              }
            >
              <p className="text-3xl font-semibold text-slate-900">12</p>
              <p className="mt-1 text-xs text-slate-500">
                Projects currently being managed.
              </p>
            </Card>

            <Card
              title="Outstanding invoices"
              subtitle="Payments awaiting collection"
            >
              <p className="text-3xl font-semibold text-slate-900">₹77,000</p>
              <p className="mt-1 text-xs text-slate-500">
                Across active client accounts.
              </p>
            </Card>
          </div>
        </Card>
      </section>

      {/* Alerts */}
      <section id="patterns" className="scroll-mt-24 space-y-4">
        <SectionHeading
          icon={CircleDot}
          title="Feedback and alerts"
          description="Communicate important updates and system feedback."
        />

        <Card title="Alert variants" subtitle="Different levels of user feedback">
          <div className="space-y-3">
            <Alert type="info" title="Information">
              Your workspace data has been synchronized.
            </Alert>

            <Alert type="success" title="Success">
              The project changes have been saved successfully.
            </Alert>

            <Alert type="warning" title="Attention required">
              One invoice is approaching its payment deadline.
            </Alert>

            <Alert type="error" title="Something went wrong">
              The requested action could not be completed.
            </Alert>
          </div>

          {showAlert && (
            <div className="mt-5">
              <Alert
                type="info"
                title="Dismissible alert"
                onClose={() => setShowAlert(false)}
              >
                You can close this message using the close control.
              </Alert>
            </div>
          )}

          {!showAlert && (
            <div className="mt-4">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowAlert(true)}
              >
                Show alert again
              </Button>
            </div>
          )}
        </Card>

        {/* Empty state */}
        <Card title="Empty state" subtitle="A helpful message when no records exist">
          <EmptyState
            icon={Inbox}
            title="No projects yet"
            description="Projects created for your clients will appear here. Start by adding your first project."
            action={
              <Button size="sm" onClick={() => alert("Create project action")}>
                Create project
              </Button>
            }
          />
        </Card>
      </section>

      {/* Design principles */}
      <Card title="PENTRA design principles" subtitle="Guidelines for future components and pages">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Principle
            number="01"
            title="Clarity over complexity"
            description="Keep important information visible and avoid unnecessary visual noise."
          />
          <Principle
            number="02"
            title="Consistent interactions"
            description="Use shared buttons, inputs, cards, and status indicators across modules."
          />
          <Principle
            number="03"
            title="Meaningful color"
            description="Use color to communicate status and priority, not just decoration."
          />
          <Principle
            number="04"
            title="Responsive by default"
            description="Ensure tables, cards, and navigation work across desktop and mobile."
          />
        </div>
      </Card>
    </div>
  );
};

const SectionHeading = ({ icon: Icon, title, description }) => (
  <div className="flex items-start gap-3">
    <div className="rounded-lg bg-indigo-50 p-2.5 text-indigo-600">
      <Icon size={18} />
    </div>
    <div>
      <h2 className="text-base font-semibold text-slate-900">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
  </div>
);

const TypeSample = ({ label, className, sample }) => (
  <div className="grid grid-cols-1 gap-2 border-b border-slate-100 pb-4 last:border-0 last:pb-0 md:grid-cols-[230px_1fr] md:items-center">
    <p className="text-xs font-medium text-slate-400">{label}</p>
    <p className={`text-slate-900 ${className}`}>{sample}</p>
  </div>
);

const Principle = ({ number, title, description }) => (
  <div className="flex gap-3">
    <span className="pt-0.5 text-xs font-semibold text-indigo-600">
      {number}
    </span>
    <div>
      <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
      <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>
    </div>
  </div>
);

export default DesignSystem;
