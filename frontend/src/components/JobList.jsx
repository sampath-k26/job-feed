import JobCard from "./JobCard";
import Button from "./Button";

export default function JobList({
  jobs,
  appliedFilters,
  loading,
  error,
  onRetry,
  onReset,
}) {
  const summaryParts = [
    appliedFilters.fresherOnly ? "Freshers only" : "All experience levels",
    appliedFilters.city ? appliedFilters.city : "All cities",
    appliedFilters.roleContains
      ? `matching "${appliedFilters.roleContains.trim()}"`
      : null,
  ].filter(Boolean);

  return (
    <section className="tile tile--parchment" aria-label="Job results">
      <div className="tile__inner">
        <div className="results-header">
          <h2 className="results-header__title">
            {loading
              ? "Loading openings..."
              : `${jobs.length} ${jobs.length === 1 ? "Opening" : "Openings"}`}
          </h2>
          <p className="results-header__summary">
            {summaryParts.join(" · ")} · Sorted newest first
          </p>
        </div>

        {error ? (
          <div className="empty-state" role="alert">
            <h3 className="empty-state__title">Could not load job feed.</h3>
            <p className="empty-state__copy">{error}</p>
            <Button variant="primary" onClick={onRetry}>
              Try again
            </Button>
          </div>
        ) : loading ? (
          <div className="empty-state">
            <p className="empty-state__copy">Fetching matching roles...</p>
          </div>
        ) : jobs.length === 0 ? (
          <div className="empty-state">
            <h3 className="empty-state__title">No matching roles found.</h3>
            <p className="empty-state__copy">
              Try clearing your role keyword, choosing another city, or turning
              off the Freshers Only filter.
            </p>
            <Button variant="primary" onClick={onReset}>
              Reset filters
            </Button>
          </div>
        ) : (
          <div className="jobs-grid">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
