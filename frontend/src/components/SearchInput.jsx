export default function SearchInput({
  id = "role-query",
  label = "Role or keyword",
  value,
  placeholder = "Search role (e.g. analyst, developer)",
  onChange,
}) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <div className="search-input-wrap">
        <svg
          className="search-input-wrap__icon"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="7"
            cy="7"
            r="5.2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M11 11l3.5 3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        <input
          id={id}
          type="search"
          className="search-input"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
}
