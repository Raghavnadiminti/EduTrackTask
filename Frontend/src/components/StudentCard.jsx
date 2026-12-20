import React from 'react';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import {
  CLASS_BADGE_STYLES,
  STREAM_BADGE_STYLES,
  getInitials,
} from '../utils/constants';

export default function StudentCard({ student, onEdit, onDelete, onView }) {
  const classStyle =
    CLASS_BADGE_STYLES[student.class] ||
    'bg-[#F7F7F5] text-[#202124] border-[#E8E8E5]';
  const streamStyle =
    STREAM_BADGE_STYLES[student.stream] ||
    'bg-[#F7F7F5] text-[#202124] border-[#E8E8E5]';

  return (
    <article className="bg-[#FFFFFF] border border-[#E8E8E5] rounded-lg p-4 hover:border-[#D4D4CF] transition-colors flex flex-col justify-between gap-3">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#F0EFFD] border border-[#635BDB]/15 flex items-center justify-center text-[11px] font-medium text-[#635BDB] shrink-0 select-none">
              {getInitials(student.name)}
            </div>
            <div className="min-w-0">
              <button
                type="button"
                onClick={() => onView(student)}
                className="text-[13px] font-medium text-[#202124] hover:text-[#635BDB] truncate block text-left transition-colors"
              >
                {student.name}
              </button>
              <div className="flex flex-wrap items-center gap-1.5 mt-1">
                <span
                  className={`inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-medium border ${classStyle}`}
                >
                  Class {student.class}
                </span>
                <span
                  className={`inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-medium border ${streamStyle}`}
                >
                  {student.stream}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-0.5 shrink-0">
            <button
              type="button"
              onClick={() => onView(student)}
              className="p-1.5 rounded text-[#777A80] hover:text-[#202124] hover:bg-[#F7F7F5] transition-colors"
              aria-label={`View ${student.name}`}
            >
              <Eye className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => onEdit(student)}
              className="p-1.5 rounded text-[#777A80] hover:text-[#635BDB] hover:bg-[#F0EFFD] transition-colors"
              aria-label={`Edit ${student.name}`}
            >
              <Pencil className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => onDelete(student)}
              className="p-1.5 rounded text-[#777A80] hover:text-red-600 hover:bg-red-50 transition-colors"
              aria-label={`Delete ${student.name}`}
            >
              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>

      <div className="pt-2.5 border-t border-[#E8E8E5] flex flex-wrap gap-1.5">
        {student.interests && student.interests.length > 0 ? (
          student.interests.map((interest) => (
            <span
              key={interest}
              className="inline-flex items-center px-2 py-0.5 rounded text-[11px] bg-[#F7F7F5] text-[#777A80] border border-[#E8E8E5]"
            >
              {interest}
            </span>
          ))
        ) : (
          <span className="text-[11px] text-[#777A80]/60">No interests specified</span>
        )}
      </div>
    </article>
  );
}
