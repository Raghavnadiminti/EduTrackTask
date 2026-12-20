import React from 'react';
import { Users, Search, Plus, RotateCcw } from 'lucide-react';

export default function EmptyState({ hasFilters, onResetFilters, onAddStudent }) {
  return (
    <div className="py-16 px-6 text-center flex flex-col items-center justify-center">
      <div className="w-10 h-10 rounded-lg bg-[#FAFAF9] border border-[#E8E8E5] flex items-center justify-center text-[#777A80] mb-3">
        {hasFilters ? (
          <Search className="w-4 h-4" strokeWidth={1.75} />
        ) : (
          <Users className="w-4 h-4" strokeWidth={1.75} />
        )}
      </div>
      <h3 className="text-[14px] font-medium text-[#202124]">
        {hasFilters ? 'No matching students' : 'No students in directory'}
      </h3>
      <p className="text-[13px] text-[#777A80] mt-1 max-w-xs leading-relaxed">
        {hasFilters
          ? 'No records match the current search or filter criteria.'
          : 'Add your first student to start tracking classes, streams, and career interests.'}
      </p>
      <div className="mt-4">
        {hasFilters ? (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-[12px] font-medium text-[#202124] bg-[#FFFFFF] border border-[#E8E8E5] hover:bg-[#F7F7F5] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#777A80]" strokeWidth={1.75} />
            Reset filters
          </button>
        ) : (
          <button
            type="button"
            onClick={onAddStudent}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-[12px] font-medium text-white bg-[#635BDB] hover:bg-[#534AC7] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2} />
            Add Student
          </button>
        )}
      </div>
    </div>
  );
}
