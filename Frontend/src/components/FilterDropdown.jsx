import React from 'react';
import { ChevronDown } from 'lucide-react';

export default function FilterDropdown({ label, value, onChange, options }) {
  const isActive = value !== 'All';

  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
        className={`h-9 appearance-none pl-3 pr-8 text-[13px] font-medium rounded-md border transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#635BDB]/15 ${
          isActive
            ? 'bg-[#F0EFFD] border-[#635BDB]/30 text-[#635BDB] focus:border-[#635BDB]'
            : 'bg-[#FFFFFF] border-[#E8E8E5] text-[#202124] hover:border-[#D4D4CF] focus:border-[#635BDB]'
        }`}
      >
        <option value="All" className="text-[#202124] bg-white">
          {label}: All
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt} className="text-[#202124] bg-white">
            {label}: {opt}
          </option>
        ))}
      </select>
      <ChevronDown
        className={`w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none ${
          isActive ? 'text-[#635BDB]' : 'text-[#777A80]'
        }`}
        strokeWidth={1.75}
      />
    </div>
  );
}
