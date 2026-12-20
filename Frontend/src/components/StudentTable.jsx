import React from 'react';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import {
  CLASS_BADGE_STYLES,
  STREAM_BADGE_STYLES,
  getInitials,
} from '../utils/constants';

export default function StudentTable({ students, onEdit, onDelete, onView }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-[#FAFAF9] border-b border-[#E8E8E5]">
            <th className="py-2.5 px-5 text-[11px] font-medium uppercase tracking-[0.05em] text-[#777A80]">
              Student
            </th>
            <th className="py-2.5 px-4 text-[11px] font-medium uppercase tracking-[0.05em] text-[#777A80]">
              Class
            </th>
            <th className="py-2.5 px-4 text-[11px] font-medium uppercase tracking-[0.05em] text-[#777A80]">
              Stream
            </th>
            <th className="py-2.5 px-4 text-[11px] font-medium uppercase tracking-[0.05em] text-[#777A80]">
              Areas of Interest
            </th>
            <th className="py-2.5 px-5 text-[11px] font-medium uppercase tracking-[0.05em] text-[#777A80] text-right">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E8E8E5]">
          {students.map((student) => {
            const classStyle =
              CLASS_BADGE_STYLES[student.class] ||
              'bg-[#F7F7F5] text-[#202124] border-[#E8E8E5]';
            const streamStyle =
              STREAM_BADGE_STYLES[student.stream] ||
              'bg-[#F7F7F5] text-[#202124] border-[#E8E8E5]';

            return (
              <tr
                key={student._id}
                className="group hover:bg-[#FAFAF9] transition-colors duration-100"
              >
                <td className="py-3 px-5">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-[#F0EFFD] border border-[#635BDB]/15 flex items-center justify-center text-[11px] font-medium text-[#635BDB] shrink-0 select-none">
                      {getInitials(student.name)}
                    </div>
                    <button
                      type="button"
                      onClick={() => onView(student)}
                      className="text-[13px] font-medium text-[#202124] hover:text-[#635BDB] transition-colors text-left cursor-pointer"
                    >
                      {student.name}
                    </button>
                  </div>
                </td>
                <td className="py-3 px-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border ${classStyle}`}
                  >
                    Class {student.class}
                  </span>
                </td>
                <td className="py-3 px-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border ${streamStyle}`}
                  >
                    {student.stream}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex flex-wrap gap-1.5 max-w-sm">
                    {student.interests && student.interests.length > 0 ? (
                      student.interests.slice(0, 3).map((interest) => (
                        <span
                          key={interest}
                          className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-normal bg-[#F7F7F5] text-[#777A80] border border-[#E8E8E5]"
                        >
                          {interest}
                        </span>
                      ))
                    ) : (
                      <span className="text-[12px] text-[#777A80]/60">
                        Not specified
                      </span>
                    )}
                    {student.interests && student.interests.length > 3 && (
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-medium bg-[#F7F7F5] text-[#777A80] border border-[#E8E8E5] tabular-nums">
                        +{student.interests.length - 3}
                      </span>
                    )}
                  </div>
                </td>
                <td className="py-3 px-5 text-right whitespace-nowrap">
                  <div className="inline-flex items-center justify-end gap-0.5">
                    <button
                      type="button"
                      onClick={() => onView(student)}
                      className="p-1.5 rounded text-[#777A80] hover:text-[#202124] hover:bg-[#F3F3F0] transition-colors cursor-pointer"
                      title="View profile"
                      aria-label={`View ${student.name}`}
                    >
                      <Eye className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onEdit(student)}
                      className="p-1.5 rounded text-[#777A80] hover:text-[#635BDB] hover:bg-[#F0EFFD] transition-colors cursor-pointer"
                      title="Edit student"
                      aria-label={`Edit ${student.name}`}
                    >
                      <Pencil className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(student)}
                      className="p-1.5 rounded text-[#777A80] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      title="Delete student"
                      aria-label={`Delete ${student.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
