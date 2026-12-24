const Button = ({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  icon: Icon,
  iconPosition = "left",
  type = "button",
  className = "",
  onClick,
  ...props
}) => {
  const baseStyles =
      "inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
      primary:
        "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500",

      secondary:
        "bg-gray-100 text-gray-700 hover:bg-gray-200 focus:ring-gray-400",

      outline:
        "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-indigo-500",

      danger:
        "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",

      ghost:
        "bg-transparent text-gray-600 hover:bg-gray-100 focus:ring-gray-400",
    };

     const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-2.5 text-base",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        Icon && iconPosition === "left" && <Icon size={16} />
      )}

      {loading ? "Loading..." : children}

      {!loading && Icon && iconPosition === "right" && (
        <Icon size={16} />
      )}
    </button>
  );
};

export default Button;
