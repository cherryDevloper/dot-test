import type { Product } from '@features/products/types/product';
import { Modal, Button } from '@components/ui';

interface DeleteConfirmDialogProps {
  product: Product | null;
  isDeleting: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteConfirmDialog({
  product,
  isDeleting,
  onConfirm,
  onCancel,
}: DeleteConfirmDialogProps) {
  return (
    <Modal
      isOpen={product !== null}
      onClose={onCancel}
      title="تأیید حذف محصول"
    >
      <p className="mb-6 text-sm text-[var(--color-text-secondary)]">
        آیا از حذف محصول «{product?.name}» اطمینان دارید؟ این عمل قابل بازگشت نیست.
      </p>
      <div className="flex justify-end gap-3">
        <Button variant="secondary" onClick={onCancel} disabled={isDeleting}>
          انصراف
        </Button>
        <Button variant="danger" onClick={onConfirm} loading={isDeleting}>
          حذف
        </Button>
      </div>
    </Modal>
  );
}
