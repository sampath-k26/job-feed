import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Button from "../components/Button";

export default function NotFoundPage({ pathname, onNavigateHome }) {
  return (
    <>
      <Navbar onNavigateHome={onNavigateHome} />
      <main className="tile tile--light">
        <div className="not-found">
          <p className="not-found__code">404 · Page Not Found</p>
          <h1 className="not-found__title">
            The page you&apos;re looking for can&apos;t be found.
          </h1>
          <p className="not-found__copy">
            No route matches <strong>{pathname}</strong>. Return to the job
            feed to search fresher-ready roles.
          </p>
          <Button variant="primary" onClick={onNavigateHome}>
            Back to Job Feed
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
