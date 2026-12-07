export default function Button({
  children,
  variant = "primary",
  type = "button",
  fullWidthOnMobile = false,
  onClick,
  ...rest
}) {
  const classes = [
    "btn",
    variant === "secondary" ? "btn--secondary" : "btn--primary",
    fullWidthOnMobile ? "btn--full-mobile" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
