interface Props {
  loading: boolean;
  disabled: boolean;
  onClick: () => void;
}

export default function AddToCartButton({ loading, disabled, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        padding: "1rem 2rem",
        backgroundColor: "#000",
        color: "#fff",
        border: "none",
        cursor: disabled ? "not-allowed" : "pointer",
        fontSize: "1rem",
      }}
    >
      {loading ? "Adding..." : "Add to Cart"}
    </button>
  );
}