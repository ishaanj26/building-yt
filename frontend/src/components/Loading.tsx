import "./Loading.css";

export function Loading() {
  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <span className="loading-spinner" aria-hidden="true" />
      <span className="loading-label">Loading...</span>
    </div>
  );
}