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