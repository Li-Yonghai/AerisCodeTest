interface Props {
  value: number;
  max: number;
  onChange: (val: number) => void;
  disabled: boolean;
}

export default function QuantityControl({ value, max, onChange, disabled }: Props) {
  return (
    <div style={{ margin: "1rem 0", display: "flex", alignItems: "center", gap: "0.5rem" }}>
      <button
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={disabled || value <= 1}
        style={{ width: "2rem", height: "2rem" }}
      >
        -
      </button>
      <span style={{ padding: "0 1rem" }}>{value}</span>
      <button
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={disabled || value >= max}
        style={{ width: "2rem", height: "2rem" }}
      >
        +
      </button>
    </div>
  );
}