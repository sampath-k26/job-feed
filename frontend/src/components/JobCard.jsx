export default function JobCard({ job }) {
  return (
    <article className="job-card">
      <div className="job-card__top">
        <div className="job-card__meta-row">
          <span className="job-card__company">{job.company}</span>
          <time className="job-card__date" dateTime={job.posted_on}>
            {job.posted_on}
          </time>
        </div>

        <h3 className="job-card__title">{job.title}</h3>

        <div className="job-card__chips">
          <span className="chip">{job.city}</span>
          <span className="chip chip--fresher">{job.experience}</span>
        </div>
      </div>

      <div className="job-card__footer">
        <span className="job-card__id">{job.id}</span>
        <a
          className="text-link"
          href={job.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          View role ›
        </a>
      </div>
    </article>
  );
}
