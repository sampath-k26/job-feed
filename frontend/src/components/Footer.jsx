export default function Footer({ totalSourceCount }) {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__legal">
          JobFeed curates{" "}
          {typeof totalSourceCount === "number"
            ? `${totalSourceCount} starter listings`
            : "starter listings"}
          , deduplicated by company, role, and normalized city, sorted newest
          first.
        </p>
        <p className="footer__legal">
          Built with React + Python API · Ready for Vercel deployment.
        </p>
      </div>
    </footer>
  );
}
