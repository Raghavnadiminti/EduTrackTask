import React from 'react';
import {
  LayoutGrid,
  Users,
  UserPlus,
  Settings,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'students', label: 'Students', icon: Users },
  { id: 'dashboard', label: 'Overview', icon: LayoutGrid },
  { id: 'add-student', label: 'Add Student', icon: UserPlus },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({
  activeTab,
  onSelectTab,
  onOpenAddModal,
  isOpen,
  onClose,
}) {
  const handleItemClick = (id) => {
    if (id === 'add-student') {
      onOpenAddModal();
    } else {
      onSelectTab(id);
    }
    if (onClose) onClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#202124]/25 backdrop-blur-[1px] lg:hidden animate-fade-in"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-60 bg-[#FFFFFF] border-r border-[#E8E8E5] flex flex-col transition-transform duration-200 ease-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Typographic Wordmark */}
        <div className="h-14 px-4 flex items-center justify-between border-b border-[#E8E8E5]">
          <button
            type="button"
            onClick={() => handleItemClick('students')}
            className="flex items-center gap-2.5 text-left focus:outline-none group"
          >
            <span className="w-6 h-6 rounded-md bg-[#202124] text-white text-[11px] font-semibold tracking-tighter flex items-center justify-center select-none">
              ET
            </span>
            <span className="text-[14px] font-medium tracking-[-0.02em] text-[#202124]">
              EduTrack
            </span>
            <span className="text-[10px] font-medium text-[#777A80] bg-[#F7F7F5] border border-[#E8E8E5] px-1.5 py-0.5 rounded">
              EDU
            </span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-md text-[#777A80] hover:text-[#202124] hover:bg-[#F7F7F5] transition-colors"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav
          className="flex-1 px-3 py-4 space-y-1 overflow-y-auto"
          aria-label="Workspace Navigation"
        >
          <p className="px-2.5 pb-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[#777A80]">
            Workspace
          </p>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleItemClick(item.id)}
                className={`relative w-full h-9 flex items-center gap-2.5 px-2.5 rounded-md text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[#F0EFFD] text-[#635BDB]'
                    : 'text-[#777A80] hover:text-[#202124] hover:bg-[#F7F7F5]'
                }`}
              >
                {isActive && (
                  <span
                    className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-r bg-[#635BDB]"
                    aria-hidden="true"
                  />
                )}
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-[#635BDB]' : 'text-[#777A80]'
                  }`}
                  strokeWidth={1.75}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Anchored Profile */}
        <div className="p-3 border-t border-[#E8E8E5]">
          <div className="flex items-center gap-2.5 px-2 py-2 rounded-md">
            <div className="w-7 h-7 rounded-full bg-[#F0EFFD] border border-[#635BDB]/20 flex items-center justify-center text-[11px] font-medium text-[#635BDB] shrink-0">
              AD
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium text-[#202124] truncate leading-tight">
                Academic Admin
              </p>
              <p className="text-[11px] text-[#777A80] truncate leading-tight mt-0.5">
                Senior Secondary
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
