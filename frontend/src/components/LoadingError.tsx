interface Props {
  loading: boolean;
  error: string | null;
}

export default function LoadingError({ loading, error }: Props) {
  if (loading) return <div style={{ padding: "2rem" }}>Loading...</div>;
  if (error) return <div style={{ color: "red", padding: "2rem" }}>{error}</div>;
  return null;
}