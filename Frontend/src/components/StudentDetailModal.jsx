import React, { useEffect } from 'react';
import { X, Pencil, Calendar } from 'lucide-react';
import {
  CLASS_BADGE_STYLES,
  STREAM_BADGE_STYLES,
  getInitials,
} from '../utils/constants';

export default function StudentDetailModal({ student, isOpen, onClose, onEdit }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !student) return null;

  const classStyle =
    CLASS_BADGE_STYLES[student.class] ||
    'bg-[#F7F7F5] text-[#202124] border-[#E8E8E5]';
  const streamStyle =
    STREAM_BADGE_STYLES[student.stream] ||
    'bg-[#F7F7F5] text-[#202124] border-[#E8E8E5]';

  const formattedDate = student.createdAt
    ? new Date(student.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Recently';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#202124]/25 backdrop-blur-[1px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-[#FFFFFF] rounded-lg border border-[#E8E8E5] shadow-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E8E8E5] flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-[#F0EFFD] border border-[#635BDB]/15 flex items-center justify-center text-[12px] font-medium text-[#635BDB] shrink-0">
              {getInitials(student.name)}
            </div>
            <div className="min-w-0">
              <h3
                id="student-detail-title"
                className="text-[14px] font-medium text-[#202124] truncate"
              >
                {student.name}
              </h3>
              <p className="text-[11px] text-[#777A80] flex items-center gap-1 mt-0.5">
                <Calendar className="w-3 h-3" strokeWidth={1.75} />
                Added {formattedDate}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-[#777A80] hover:text-[#202124] hover:bg-[#F7F7F5] transition-colors cursor-pointer"
            aria-label="Close details"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="p-5 space-y-5">
          <div className="grid grid-cols-2 border border-[#E8E8E5] rounded-md divide-x divide-[#E8E8E5] bg-[#FAFAF9]">
            <div className="p-3">
              <p className="text-[11px] font-medium uppercase tracking-[0.04em] text-[#777A80]">
                Class
              </p>
              <span
                className={`mt-1.5 inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border ${classStyle}`}
              >
                Class {student.class}
              </span>
            </div>
            <div className="p-3">
              <p className="text-[11px] font-medium uppercase tracking-[0.04em] text-[#777A80]">
                Stream
              </p>
              <span
                className={`mt-1.5 inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border ${streamStyle}`}
              >
                {student.stream}
              </span>
            </div>
          </div>

          <div>
            <p className="text-[12px] font-medium text-[#202124] mb-2">
              Areas of Interest
            </p>
            {student.interests && student.interests.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {student.interests.map((interest) => (
                  <span
                    key={interest}
                    className="inline-flex items-center px-2 py-0.5 rounded text-[12px] bg-[#F7F7F5] text-[#202124] border border-[#E8E8E5]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-[12px] text-[#777A80]">
                No career interests specified.
              </p>
            )}
          </div>
        </div>

        <div className="px-5 py-3.5 border-t border-[#E8E8E5] bg-[#FAFAF9] flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="h-8 px-3 rounded-md text-[12px] font-medium text-[#202124] bg-[#FFFFFF] border border-[#E8E8E5] hover:bg-[#F7F7F5] transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onEdit(student);
            }}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-[12px] font-medium text-white bg-[#635BDB] hover:bg-[#534AC7] transition-colors cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" strokeWidth={1.75} />
            Edit Student
          </button>
        </div>
      </div>
    </div>
  );
}
