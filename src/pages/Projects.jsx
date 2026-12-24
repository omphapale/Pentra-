import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Plus,
  BriefcaseBusiness,
  CalendarDays,
  ArrowUpRight,
  LayoutGrid,
  List,
  SlidersHorizontal,
  FolderKanban,
  Clock3,
  Users,
  CircleDollarSign,
  X,
} from "lucide-react";

import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Tabs from "../components/ui/Tabs";
import StatusBadge from "../components/ui/StatusBadge";
import EmptyState from "../components/ui/EmptyState";

import { projects } from "../data/projects";
import { clients } from "../data/clients";

import {
  formatCurrency,
  formatDate,
} from "../utils/status";