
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

