export default function ToggleSwitch({
  id = "fresher-only-toggle",
  title,
  hint,
  checked,
  onChange,
}) {
  return (
    <div className="toggle-row">
      <div className="toggle-row__text">
        <span className="toggle-row__title" id={`${id}-label`}>
          {title}
        </span>
        {hint ? <span className="toggle-row__hint">{hint}</span> : null}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={`${id}-label`}
        className={`toggle-switch ${checked ? "toggle-switch--checked" : ""}`}
        onClick={() => onChange(!checked)}
      >
        <span className="toggle-switch__thumb" />
      </button>
    </div>
  );
}
