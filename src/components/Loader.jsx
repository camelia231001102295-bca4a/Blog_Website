export default function Loader({ label = "Loading posts" }) {
  return (
    <div className="center" role="status">
      <div className="spinner" />
      <p className="muted">{label}</p>
    </div>
  );
}