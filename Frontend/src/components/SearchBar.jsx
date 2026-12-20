import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search students by name...',
}) {
  return (
    <div className="relative flex-1 min-w-[200px]">
      <Search
        className="w-3.5 h-3.5 text-[#777A80] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
        strokeWidth={1.75}
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full h-9 pl-8.5 pr-8 text-[13px] bg-[#FFFFFF] border border-[#E8E8E5] rounded-md text-[#202124] placeholder:text-[#777A80]/75 focus:outline-none focus:border-[#635BDB] focus:ring-2 focus:ring-[#635BDB]/15 transition-all"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#777A80] hover:text-[#202124] rounded transition-colors"
          aria-label="Clear search"
        >
          <X className="w-3.5 h-3.5" strokeWidth={1.75} />
        </button>
      )}
    </div>
  );
}
