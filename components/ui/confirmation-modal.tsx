import { useState } from "react";
import { ConfirmationModalProps } from "@/types/interface";
import Button from "./button";
import { ButtonSize, ButtonType, ButtonVariant } from "@/types/enums";

const ConfirmationModal = ({
  title,
  description,
  onClick,
  onCancel,
}: ConfirmationModalProps) => {
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    await onClick();
    setLoading(false);
  };
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[999] backdrop-blur-sm">
      <div className="bg-[var(--bg-secondary)] text-[var(--text-white)] w-[90%] max-w-sm rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-center gap-2 mb-3">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            onClick={onCancel}
            className="text-[var(--text-white)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            X
          </button>
        </div>

        <p className="text-[var(--text-primary)] mb-6">{description}</p>

        <div className="flex justify-end gap-3">
          <Button
            type={ButtonType.BUTTON}
            label="Cancel"
            onClick={onCancel}
            variant={ButtonVariant.SECONDARY}
            size={ButtonSize.EXTRASMALL}
          />
          <Button
            type={ButtonType.BUTTON}
            onClick={handleConfirm}
            variant={ButtonVariant.DANGER}
            label="Confirm"
            size={ButtonSize.EXTRASMALL}
            isLoading={loading}
          />
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
