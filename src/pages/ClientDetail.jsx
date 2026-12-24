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