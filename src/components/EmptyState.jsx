export default function EmptyState({ title, text, children }) {
  return (
    <div className="notice">
      <h3>{title}</h3>
      <p>{text}</p>
      {children}
    </div>
  );
}