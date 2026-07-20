export function Card({ children, className = "" }) {
  return <div className={`da-card ${className}`}>{children}</div>;
}
