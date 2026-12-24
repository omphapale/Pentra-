const Input = ({
  label,
  name,
  type = "text",
  placeholder = "",
  value,
  defaultValue,
  onChange,
  error,
  helperText,
  icon: Icon,
  iconPosition = "left",
  disabled = false,
  required = false,
  className = "",
  inputClassName = "",
  ...props
}) => {
  const hasError = Boolean(error);

  return(
    <div className={`w-full ${className}`}>
      {label && (
        <label
          htmlFor={name}
          className="mb-1.5 block text-sm font-medium text-gray-700"
        >
          {label}
          {required && (
            <span className="ml-1 text-red-500">*</span>
          )}
        </label>
      )}

      <div className="relative">
        {Icon && iconPosition === "left" && (
          <Icon
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
        )}

        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className={`
            w-full rounded-lg border bg-white px-3 py-2.5
            text-sm text-gray-800 placeholder:text-gray-400
            outline-none transition-all duration-200
            focus:ring-2 focus:ring-indigo-100
            disabled:cursor-not-allowed disabled:bg-gray-100
            ${Icon && iconPosition === "left" ? "pl-10" : ""}
            ${Icon && iconPosition === "right" ? "pr-10" : ""}
            ${
              hasError
                ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                : "border-gray-300 focus:border-indigo-500"
            }
            ${inputClassName}
          `}
          {...props}
        />

        {Icon && iconPosition === "right" && (
          <Icon
            size={17}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
        )}
      </div>

      {hasError ? (
        <p className="mt-1.5 text-xs text-red-500">
          {error}
        </p>
      ) : helperText ? (
        <p className="mt-1.5 text-xs text-gray-500">
          {helperText}
        </p>
      ) : null}
    </div>
  );

}

export default Input;