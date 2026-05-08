import { DIMENSION_LABELS, type Dimension } from '@/lib/types';

interface Props {
  covered: string[];
}

export function DimensionProgress({ covered }: Props) {
  const dims: Dimension[] = ['context', 'role', 'decision', 'challenge', 'action', 'result', 'reflection'];
  const count = covered.length;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${(count / 7) * 100}%` }}
          />
        </div>
        <span className="text-sm text-muted-foreground shrink-0">{count}/7 维度</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {dims.map((dim) => (
          <span
            key={dim}
            className={`text-xs px-2 py-1 rounded-full ${
              covered.includes(dim)
                ? 'bg-primary/10 text-primary'
                : 'bg-muted text-muted-foreground'
            }`}
          >
            {covered.includes(dim) ? '✓' : '○'} {DIMENSION_LABELS[dim]}
          </span>
        ))}
      </div>
    </div>
  );
}
