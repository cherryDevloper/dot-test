import { Skeleton } from './Skeleton';

interface TableRowSkeletonProps {
  columnCount?: number;
}

export function TableRowSkeleton({ columnCount = 8 }: TableRowSkeletonProps) {
  return (
    <tr>
      {Array.from({ length: columnCount }).map((_, i) => (
        <td key={i} className="px-4 py-3">
          <Skeleton className="h-4 w-full" />
        </td>
      ))}
    </tr>
  );
}
