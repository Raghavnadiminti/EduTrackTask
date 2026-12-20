import React, { useEffect } from 'react';
import { Trash2 } from 'lucide-react';

export default function DeleteConfirmationModal({
  student,
  isOpen,
  onClose,
  onConfirm,
  isDeleting,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !isDeleting) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isDeleting, onClose]);

  if (!isOpen || !student) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#202124]/25 backdrop-blur-[1px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isDeleting) onClose();
      }}
    >
      <div className="w-full max-w-sm bg-[#FFFFFF] rounded-lg border border-[#E8E8E5] shadow-lg p-5">
        <div className="w-9 h-9 rounded-md bg-red-50 border border-red-200/80 flex items-center justify-center text-red-600 mb-3.5">
          <Trash2 className="w-4 h-4" strokeWidth={1.75} />
        </div>

        <h3
          id="delete-modal-title"
          className="text-[14px] font-medium text-[#202124]"
        >
          Remove student record
        </h3>
        <p className="text-[13px] text-[#777A80] mt-1 leading-relaxed">
          Are you sure you want to delete{' '}
          <span className="font-medium text-[#202124]">{student.name}</span>?
          This action permanently removes the record.
        </p>

        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="h-8 px-3 rounded-md text-[12px] font-medium text-[#202124] bg-[#FFFFFF] border border-[#E8E8E5] hover:bg-[#F7F7F5] transition-colors disabled:opacity-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="h-8 px-3.5 rounded-md text-[12px] font-medium text-white bg-red-600 hover:bg-red-700 transition-colors disabled:opacity-60 cursor-pointer"
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
