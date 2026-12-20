import React from 'react';
import { Menu, Plus } from 'lucide-react';

export default function Navbar({ onOpenSidebar, onOpenAddModal }) {
  return (
    <header className="sticky top-0 z-30 h-14 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E8E8E5] px-4 flex items-center justify-between lg:hidden">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="p-1.5 -ml-1.5 rounded-md text-[#777A80] hover:text-[#202124] hover:bg-[#F7F7F5] transition-colors"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" strokeWidth={1.75} />
        </button>
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded bg-[#202124] text-white text-[10px] font-semibold tracking-tighter flex items-center justify-center">
            ET
          </span>
          <span className="text-[14px] font-medium tracking-[-0.02em] text-[#202124]">
            EduTrack
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenAddModal}
        className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-[12px] font-medium text-white bg-[#635BDB] hover:bg-[#534AC7] transition-colors"
      >
        <Plus className="w-3.5 h-3.5" strokeWidth={2} />
        Add Student
      </button>
    </header>
  );
}
