import CitySelect from "./CitySelect";
import SearchInput from "./SearchInput";
import ToggleSwitch from "./ToggleSwitch";
import Button from "./Button";

export default function SearchFilters({
  city,
  roleContains,
  fresherOnly,
  cityOptions,
  onCityChange,
  onRoleChange,
  onFresherToggle,
  onSearch,
  onReset,
}) {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <section className="filters-card" aria-label="Search filters">
      <form className="filters-form" onSubmit={handleFormSubmit}>
        <div className="filters-grid">
          <CitySelect
            value={city}
            options={cityOptions}
            onChange={onCityChange}
          />
          <SearchInput value={roleContains} onChange={onRoleChange} />
        </div>

        <div className="filters-actions">
          <ToggleSwitch
            title="Freshers Only"
            hint="Includes 0–1 year, Fresher, and Internship roles"
            checked={fresherOnly}
            onChange={onFresherToggle}
          />

          <div className="filters-buttons">
            <Button
              type="button"
              variant="secondary"
              onClick={onReset}
            >
              Reset
            </Button>
            <Button
              type="button"
              variant="primary"
              fullWidthOnMobile
              onClick={onSearch}
            >
              Search
            </Button>
          </div>
        </div>
      </form>
    </section>
  );
}
