import { Badge } from '../ui/Badge';

interface MetricCardProps {
  label: string;
  value: number | string;
  helper: string;
  tone?: 'info' | 'accent' | 'success' | 'warning' | 'danger' | 'critical';
}

export function MetricCard({
  label,
  value,
  helper,
  tone = 'info',
}: MetricCardProps) {
  return (
    <article className="metric-card">
      <Badge tone={tone}>{label}</Badge>
      <strong>{value}</strong>
      <span>{helper}</span>
    </article>
  );
}
