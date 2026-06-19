import { IconEdit, IconTrash } from '@tabler/icons-react';
import { IconButton } from '@components/ui';

interface TableActionsProps {
  onEdit?: () => void;
  onDelete?: () => void;
  editLabel?: string;
  deleteLabel?: string;
}

export function TableActions({
  onEdit,
  onDelete,
  editLabel = 'ویرایش',
  deleteLabel = 'حذف',
}: TableActionsProps) {
  return (
    <div className="flex gap-1">
      {onEdit && (
        <IconButton title={editLabel} onClick={onEdit}>
          <IconEdit size={15} />
        </IconButton>
      )}
      {onDelete && (
        <IconButton title={deleteLabel} danger onClick={onDelete}>
          <IconTrash size={15} />
        </IconButton>
      )}
    </div>
  );
}
