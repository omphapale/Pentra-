
export const STATUS_CONFIG = {
  "In Progress": {
    label: "In Progress",
    color: "indigo",
    category: "active",
  },

  "Waiting on Client": {
    label: "Waiting on Client",
    color: "amber",
    category: "waiting",
  },

  "Waiting on Us": {
    label: "Waiting on Us",
    color: "blue",
    category: "waiting",
  },

  Completed: {
    label: "Completed",
    color: "green",
    category: "success",
  },

  Blocked: {
    label: "Blocked",
    color: "red",
    category: "error",
  },

  Overdue: {
    label: "Overdue",
    color: "red",
    category: "error",
  },

  Paid: {
    label: "Paid",
    color: "green",
    category: "success",
  },

  Pending: {
    label: "Pending",
    color: "amber",
    category: "waiting",
  },

  Draft: {
    label: "Draft",
    color: "gray",
    category: "neutral",
  },

  Shortlisted: {
    label: "Shortlisted",
    color: "purple",
    category: "active",
  },

  Interview: {
    label: "Interview",
    color: "blue",
    category: "active",
  },

  Screening: {
    label: "Screening",
    color: "gray",
    category: "active",
  },

  Hired: {
    label: "Hired",
    color: "green",
    category: "success",
  },

  Negotiation: {
    label: "Negotiation",
    color: "amber",
    category: "active",
  },

  Proposal: {
    label: "Proposal",
    color: "indigo",
    category: "active",
  },

  Qualified: {
    label: "Qualified",
    color: "blue",
    category: "active",
  },

  Discovery: {
    label: "Discovery",
    color: "gray",
    category: "active",
  },
};

// Get status configuration.
export const getStatusConfig = (status) => {
  return (
    STATUS_CONFIG[status] || {
      label: status || "Unknown",
      color: "gray",
      category: "neutral",
    }
  );
};

// Check whether an item is waiting on the client.
export const isWaitingOnClient = (item) => {
  return item?.waitingOn === "Waiting on Client";
};

// Check whether an item is waiting on the internal team.
export const isWaitingOnUs = (item) => {
  return item?.waitingOn === "Waiting on Us";
};

// Format amounts in Indian Rupees.
export const formatCurrency = (amount = 0) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

// Format dates.
export const formatDate = (date) => {
  if (!date) return "Not scheduled";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Calculate project progress.
export const calculateProgress = (completed, total) => {
  if (!total || total <= 0) return 0;

  return Math.round((completed / total) * 100);
};

// Get items by status.
export const filterByStatus = (items = [], status) => {
  return items.filter((item) => item.status === status);
};

// Get items by client.
export const filterByClient = (items = [], clientId) => {
  return items.filter((item) => item.clientId === clientId);
};
