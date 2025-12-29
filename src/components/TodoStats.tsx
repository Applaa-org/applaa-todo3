interface TodoStatsProps {
  completed: number;
  total: number;
}

export function TodoStats({ completed, total }: TodoStatsProps) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="flex items-center justify-between text-sm text-muted-foreground">
      <span>
        {completed} of {total} completed
      </span>
      <span>
        {percentage}%
      </span>
    </div>
  );
}