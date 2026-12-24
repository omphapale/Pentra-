const StatusBadge = ({ status, className = "" }) => {
  const statusStyles = {
    "In Progress": "bg-indigo-50 text-indigo-700 ring-indigo-200",
    "Waiting on Client": "bg-amber-50 text-amber-700 ring-amber-200",
    "Waiting on Us": "bg-blue-50 text-blue-700 ring-blue-200",
    "Completed": "bg-green-50 text-green-700 ring-green-200",
    "Blocked": "bg-red-50 text-red-700 ring-red-200",
    "Overdue": "bg-red-50 text-red-700 ring-red-200",
    "Paid": "bg-green-50 text-green-700 ring-green-200",
    "Pending": "bg-amber-50 text-amber-700 ring-amber-200",
    "Draft": "bg-gray-100 text-gray-600 ring-gray-200",
    "Shortlisted": "bg-purple-50 text-purple-700 ring-purple-200",
    "Interview": "bg-blue-50 text-blue-700 ring-blue-200",
    "Screening": "bg-gray-100 text-gray-700 ring-gray-200",
    "Hired": "bg-green-50 text-green-700 ring-green-200",
    "Negotiation": "bg-amber-50 text-amber-700 ring-amber-200",
    "Proposal": "bg-indigo-50 text-indigo-700 ring-indigo-200",
    "Qualified": "bg-blue-50 text-blue-700 ring-blue-200",
    "Discovery": "bg-gray-100 text-gray-700 ring-gray-200",
  };

  const badgeStyle =
    statusStyles[status] || "bg-gray-100 text-gray-600 ring-gray-200";

  return (
    <span
      className={`
        inline-flex items-center whitespace-nowrap
        rounded-full px-2.5 py-1
        text-xs font-medium ring-1 ring-inset
        ${badgeStyle}
        ${className}
      `}
    >
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
};

export default StatusBadge;
