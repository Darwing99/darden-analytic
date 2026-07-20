export function Button({ children, variant = "primary", href = "#", className = "" }) {
  const baseClass = variant === "primary" ? "da-btn-primary" : "da-btn-ghost";
  return (
    <a href={href} className={`${baseClass} ${className}`}>
      {children}
    </a>
  );
}
