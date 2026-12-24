
import { useLocation } from "react-router-dom";
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
} from "lucide-react";

const pageTitles = {
  "/": {
    title: "Overview",
    subtitle: "Here's what's happening across your workspace.",
  },
  "/projects": {
    title: "Projects",
    subtitle: "Manage your team's projects and deliverables.",
  },
  "/clients": {
    title: "Clients",
    subtitle: "Manage relationships and client information.",
  },
  "/finance": {
    title: "Finance",
    subtitle: "Track invoices, payments, and revenue.",
  },
  "/hiring": {
    title: "Hiring",
    subtitle: "Manage candidates and recruitment activities.",
  },
  "/sales": {
    title: "Sales",
    subtitle: "Track opportunities and grow your business.",
  },
  "/design-system": {
    title: "Design System",
    subtitle: "Explore PENTRA's design foundations and components.",
  },
};

const Header = ({
  onMenuClick,
  onSearch,
  role = "Administrator",
}) => {
  const location = useLocation();

  const currentPage =
    pageTitles[location.pathname] || {
      title: "Workspace",
      subtitle: "Manage your workspace.",
    };

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6 lg:px-8">
      {/* Page title */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>

        <div className="min-w-0">
          <h2 className="truncate text-lg font-semibold text-gray-900">
            {currentPage.title}
          </h2>
          <p className="hidden truncate text-xs text-gray-500 sm:block">
            {currentPage.subtitle}
          </p>
        </div>
      </div>

      {/* Header actions */}
      <div className="flex items-center gap-2 sm:gap-4">
        <div className="relative hidden md:block">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="search"
            placeholder="Search anything..."
            onChange={(event) => onSearch?.(event.target.value)}
            className="w-52 rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100 lg:w-64"
          />
        </div>

        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-lg p-2.5 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
        </button>

        <div className="hidden h-8 w-px bg-gray-200 sm:block" />

        {/* User profile */}
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg p-1.5 transition hover:bg-gray-50"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
            OP
          </div>

          <div className="hidden text-left md:block">
            <p className="text-sm font-medium text-gray-800">
              Heisonberg
            </p>
            <p className="text-xs text-gray-500">{role}</p>
          </div>

          <ChevronDown
            size={16}
            className="hidden text-gray-400 md:block"
          />
        </button>
      </div>
    </header>
  );
};

export default Header;