import { useCallback, useEffect, useState } from "react";
import { fetchCities, fetchJobs } from "../api/jobsApi";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import SearchFilters from "../components/SearchFilters";
import JobList from "../components/JobList";
import Footer from "../components/Footer";

const INITIAL_FILTERS = {
  city: "",
  roleContains: "",
  fresherOnly: true,
};

function readFiltersFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const city = params.get("city") || "";
  const roleContains = params.get("q") || params.get("role_contains") || "";
  const fresherParam = params.get("fresher_only");
  const fresherOnly =
    fresherParam === null
      ? true
      : !["false", "0", "no", "off"].includes(fresherParam.toLowerCase());
  return { city, roleContains, fresherOnly };
}

function syncFiltersToUrl(filters) {
  const params = new URLSearchParams();
  if (filters.city && filters.city.trim()) {
    params.set("city", filters.city.trim());
  }
  if (filters.roleContains && filters.roleContains.trim()) {
    params.set("q", filters.roleContains.trim());
  }
  if (!filters.fresherOnly) {
    params.set("fresher_only", "false");
  }
  const qs = params.toString();
  const nextUrl = qs ? `/?${qs}` : "/";
  window.history.replaceState({}, "", nextUrl);
}

export default function FeedPage({ onNavigateHome }) {
  const [draftFilters, setDraftFilters] = useState(readFiltersFromUrl);
  const [appliedFilters, setAppliedFilters] = useState(readFiltersFromUrl);
  const [cityOptions, setCityOptions] = useState([]);
  const [totalSourceCount, setTotalSourceCount] = useState(undefined);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadJobs = useCallback(async (filters, signal) => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchJobs(filters, { signal });
      setResults(Array.isArray(data) ? data : []);
      setAppliedFilters(filters);
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message || "Unable to fetch job listings.");
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetchCities({ signal: controller.signal })
      .then((meta) => {
        if (Array.isArray(meta?.cities)) {
          setCityOptions(meta.cities);
        }
        if (typeof meta?.total === "number") {
          setTotalSourceCount(meta.total);
        }
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setCityOptions([]);
        }
      });

    loadJobs(readFiltersFromUrl(), controller.signal);

    return () => controller.abort();
  }, [loadJobs]);

  const handleSearch = () => {
    syncFiltersToUrl(draftFilters);
    loadJobs(draftFilters);
  };

  const handleReset = () => {
    setDraftFilters(INITIAL_FILTERS);
    syncFiltersToUrl(INITIAL_FILTERS);
    loadJobs(INITIAL_FILTERS);
  };

  return (
    <>
      <Navbar
        onNavigateHome={onNavigateHome}
        resultCount={loading ? undefined : results.length}
      />

      <main>
        <section className="tile tile--light">
          <div className="tile__inner">
            <HeroSection />
            <SearchFilters
              city={draftFilters.city}
              roleContains={draftFilters.roleContains}
              fresherOnly={draftFilters.fresherOnly}
              cityOptions={cityOptions}
              onCityChange={(city) =>
                setDraftFilters((prev) => ({ ...prev, city }))
              }
              onRoleChange={(roleContains) =>
                setDraftFilters((prev) => ({ ...prev, roleContains }))
              }
              onFresherToggle={(fresherOnly) =>
                setDraftFilters((prev) => ({ ...prev, fresherOnly }))
              }
              onSearch={handleSearch}
              onReset={handleReset}
            />
          </div>
        </section>

        <JobList
          jobs={results}
          appliedFilters={appliedFilters}
          loading={loading}
          error={error}
          onRetry={() => loadJobs(appliedFilters)}
          onReset={handleReset}
        />

        <section className="tile tile--dark dark-banner" aria-label="About feed">
          <div className="tile__inner--narrow">
            <h2 className="dark-banner__title">Built for first-time applicants.</h2>
            <p className="dark-banner__copy">
              Powered live by the Python search API — every listing is
              normalized across city aliases and deduplicated before matching
              your filters.
            </p>
            <a
              href="#top"
              className="text-link text-link--on-dark"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Back to filters ›
            </a>
          </div>
        </section>
      </main>

      <Footer totalSourceCount={totalSourceCount} />
    </>
  );
}
