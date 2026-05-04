interface Props {
  label: string;
  options: string[];
  value: string;
  onChange: (val: string) => void;
  disabled?: boolean;
}

export default function VariantSelector({
  label,
  options,
  value,
  onChange,
  disabled = false,
}: Props) {
  return (
    <div style={{ margin: "1rem 0" }}>
      <label style={{ display: "block", marginBottom: "0.5rem" }}>{label}</label>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        {options.map(opt => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            disabled={disabled}
            style={{
              padding: "0.5rem 1rem",
              border: value === opt ? "2px solid #000" : "1px solid #ccc",
              cursor: disabled ? "not-allowed" : "pointer",
            }}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}