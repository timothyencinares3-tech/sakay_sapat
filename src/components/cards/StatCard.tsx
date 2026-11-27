export default function StatCard({ value, label }: { value: number | string; label: string }) {
  return <div className="card stat"><strong>{value}</strong>{label}</div>;
}
