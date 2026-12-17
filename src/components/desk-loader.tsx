export function DeskLoader({ label = "Opening the desk…" }: { label?: string }) {
  return (
    <div className="desk-loader" role="status" aria-live="polite">
      <span className="desk-loader-ring" aria-hidden="true" />
      <p className="desk-loader-label">{label}</p>
    </div>
  );
}
