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
