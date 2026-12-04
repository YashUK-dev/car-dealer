import "./Skeleton.css";

export function CarCardSkeletonGrid({ count = 6, className = "cars-grid" }) {
  return (
    <div className={className} aria-busy="true" aria-label="Loading vehicles">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="skeleton-card" aria-hidden="true">
          <div className="skeleton-block skeleton-card-media" />
          <div className="skeleton-card-body">
            <div className="skeleton-block skeleton-line short" />
            <div className="skeleton-block skeleton-line title" />
            <div className="skeleton-block skeleton-line medium" />
            <div className="skeleton-card-specs">
              <div className="skeleton-block skeleton-chip" />
              <div className="skeleton-block skeleton-chip" />
              <div className="skeleton-block skeleton-chip" />
            </div>
            <div className="skeleton-card-footer">
              <div className="skeleton-block skeleton-price" />
              <div className="skeleton-block skeleton-arrow" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function CarDetailsSkeleton() {
  return (
    <div
      className="skeleton-details"
      aria-busy="true"
      aria-label="Loading vehicle details"
    >
      <div className="skeleton-block skeleton-back-link" aria-hidden="true" />

      <div className="skeleton-details-heading" aria-hidden="true">
        <div className="skeleton-details-title-group">
          <div className="skeleton-block skeleton-line short" />
          <div className="skeleton-block skeleton-line hero" />
          <div className="skeleton-block skeleton-line medium" />
        </div>
        <div className="skeleton-block skeleton-details-price" />
      </div>

      <div className="skeleton-block skeleton-details-media" aria-hidden="true" />

      <div className="skeleton-details-body" aria-hidden="true">
        <div className="skeleton-panel">
          <div className="skeleton-block skeleton-line short" />
          <div className="skeleton-block skeleton-line title" />
          <div className="skeleton-specs-grid">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="skeleton-block skeleton-spec-cell" />
            ))}
          </div>
        </div>

        <div className="skeleton-panel">
          <div className="skeleton-block skeleton-line short" />
          <div className="skeleton-block skeleton-line title" />
          <div className="skeleton-block skeleton-line full" />
          <div className="skeleton-block skeleton-line full" />
          <div className="skeleton-block skeleton-line medium" />
        </div>
      </div>
    </div>
  );
}
