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

  return
}