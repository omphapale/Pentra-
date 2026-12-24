import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  BriefcaseBusiness,
  Users,
  Wallet,
  UserRoundCheck,
  Clock3,
  AlertCircle,
  CheckCircle2,
  CalendarDays,
  Activity,
  CircleDot,
  FileText,
  MessageSquare,
  TrendingUp,
} from "lucide-react";

import Card from "../components/ui/Card";
import StatusBadge from "../components/ui/StatusBadge";

import { projects } from "../data/projects";
import { clients } from "../data/clients";
import { invoices, financeSummary } from "../data/finance";
import { candidates } from "../data/hiring";
import { opportunities, salesSummary } from "../data/sales";
import { activities, attentionItems } from "../data/activity";

import { formatCurrency, formatDate } from "../utils/status";

