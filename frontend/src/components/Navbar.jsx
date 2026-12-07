export default function Navbar({ onNavigateHome, resultCount }) {
  return (
    <>
      <header className="global-nav">
        <div className="global-nav__inner">
          <button
            type="button"
            className="global-nav__brand"
            onClick={onNavigateHome}
          >
            JobFeed
          </button>
          <nav className="global-nav__links" aria-label="Primary navigation">
            <button
              type="button"
              className="global-nav__link"
              onClick={onNavigateHome}
            >
              Feed
            </button>
          </nav>
        </div>
      </header>

      <div className="sub-nav-frosted">
        <div className="sub-nav-frosted__inner">
          <h2 className="sub-nav-frosted__title">Fresher Roles</h2>
          {typeof resultCount === "number" ? (
            <span className="sub-nav-frosted__meta">
              {resultCount} {resultCount === 1 ? "role" : "roles"}
            </span>
          ) : null}
        </div>
      </div>
    </>
  );
}
