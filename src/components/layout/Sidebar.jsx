import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  Wallet,
  UserRoundSearch,
  TrendingUp,
  Palette,
  X,
  Layers,
  Settings,
  HelpCircle,
} from "lucide-react";

const navigation = [
  {
    label: "WORKSPACE",
    items: [
      { name: "Home", path: "/", icon: LayoutDashboard, roles: ["Administrator", "Editor"] },
      { name: "Projects", path: "/projects", icon: FolderKanban, roles: ["Administrator", "Editor"] },
      { name: "Clients", path: "/clients", icon: Users, roles: ["Administrator", "Editor"] },
    ],
  },
  {
    label: "BUSINESS",
    items: [
      { name: "Finance", path: "/finance", icon: Wallet, roles: ["Administrator"] },
      { name: "Hiring", path: "/hiring", icon: UserRoundSearch, roles: ["Administrator"] },
      { name: "Sales", path: "/sales", icon: TrendingUp, roles: ["Administrator"] },
    ],
  },
  {
    label: "PREFERENCES",
    items: [
      { name: "Design System", path: "/design-system", icon: Palette, roles: ["Administrator"] },
    ],
  },
];

const Sidebar = ({
  role = "Administrator",
  isOpen = false,
  onClose,
}) => {
  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-50 flex w-64 flex-col
        bg-[#111827] text-gray-300
        transition-transform duration-300
        lg:translate-x-0
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}
    >
      {/* Brand */}
      <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <Layers size={21} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-wide text-white">
              PENTRA
            </h1>
            <p className="text-[10px] tracking-widest text-gray-400">
              FIVE APP, ONE PLACE
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="Close navigation"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-7">
        {navigation.map((section) => {
          const visibleItems = section.items.filter((item) =>
            item.roles.includes(role)
          );

          if (visibleItems.length === 0) return null;

          return (
            <div key={section.label}>
              <p className="mb-3 px-3 text-[10px] font-semibold tracking-[0.15em] text-gray-500">
                {section.label}
              </p>

              <div className="space-y-1">
                {visibleItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === "/"}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `
                          flex items-center gap-3 rounded-lg px-3 py-2.5
                          text-sm font-medium transition-all duration-200
                          ${
                            isActive
                              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-950/20"
                              : "text-gray-400 hover:bg-white/5 hover:text-white"
                          }
                        `
                      }
                    >
                      <Icon size={18} />
                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-white/10 p-4">
        <div className="mb-3 flex items-center gap-3 rounded-lg bg-white/5 p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-semibold text-indigo-300">
            OP
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-white">
              Heisonberg
            </p>
            <p className="text-xs text-gray-400">{role}</p>
          </div>
        </div>

        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-400 hover:bg-white/5 hover:text-white"
        >
          <HelpCircle size={17} />
          Help & Support
        </button>

        <button
          type="button"
          className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-400 hover:bg-white/5 hover:text-white"
        >
          <Settings size={17} />
          Settings
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
