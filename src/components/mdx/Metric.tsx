export function Metric({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note?: string;
}) {
  return (
    <dl className="mdx-metric">
      <dt>{label}</dt>
      <dd>{value}</dd>
      {note ? <dd className="mdx-metric-note">{note}</dd> : null}
    </dl>
  );
}
