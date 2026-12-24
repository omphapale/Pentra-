const TableRow = ({
  children,
  onClick,
  className = "",
  isClickable = false,
  ...props
}) => {
  return (
    <tr
      onClick={onClick}
      className={`
        border-b border-gray-100
        transition-colors duration-150
        ${
          isClickable || onClick
            ? "cursor-pointer hover:bg-gray-50"
            : ""
        }
        ${className}
      `}
      {...props}
    >
      {children}
    </tr>
  );
};

export default TableRow;
