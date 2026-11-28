export function DashboardSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite">
      <div className="kpi-grid">
        <div className="skeleton-block skeleton-kpi" />
        <div className="skeleton-block skeleton-kpi" />
        <div className="skeleton-block skeleton-kpi" />
        <div className="skeleton-block skeleton-kpi" />
      </div>
      <div className="two-col-grid">
        <div className="skeleton-block skeleton-chart" />
        <div className="skeleton-block skeleton-chart" />
      </div>
    </div>
  );
}
