import {
  Info,
  CheckCircle,
  AlertTriangle,
  XCircle,
  X,
} from "lucide-react";

const Alert = ({
  type = "info",
  title,
  children,
  onClose,
  className = "",
}) => {
  const alertStyles = {
    info: {
      container: "bg-blue-50 border-blue-200 text-blue-800",
      icon: Info,
    },
    success: {
      container: "bg-green-50 border-green-200 text-green-800",
      icon: CheckCircle,
    },
    warning: {
      container: "bg-amber-50 border-amber-200 text-amber-800",
      icon: AlertTriangle,
    },
    error: {
      container: "bg-red-50 border-red-200 text-red-800",
      icon: XCircle,
    },
  };

  const currentStyle = alertStyles[type] || alertStyles.info;
  const Icon = currentStyle.icon;

  return (
    <div
      role="alert"
      className={`
        flex items-start gap-3 rounded-lg border p-4
        ${currentStyle.container}
        ${className}
      `}
    >
      <Icon size={20} className="mt-0.5 shrink-0" />

      <div className="min-w-0 flex-1">
        {title && (
          <h4 className="text-sm font-semibold">
            {title}
          </h4>
        )}

        {children && (
          <div className={`${title ? "mt-1" : ""} text-sm leading-5`}>
            {children}
          </div>
        )}
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss alert"
          className="shrink-0 rounded-md p-1 opacity-70 transition hover:bg-black/5 hover:opacity-100"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default Alert;
