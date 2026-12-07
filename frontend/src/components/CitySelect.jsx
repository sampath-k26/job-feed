export default function CitySelect({
  id = "city-filter",
  label = "City",
  value,
  options,
  onChange,
}) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <div className="city-select-wrap">
        <select
          id={id}
          className="city-select"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="">All Cities</option>
          {options.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
        <svg
          className="city-select-wrap__chevron"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 6l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
