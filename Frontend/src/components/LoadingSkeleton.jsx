import React from 'react';

export default function LoadingSkeleton() {
  return (
    <div className="divide-y divide-[#E8E8E5]">
      <div className="hidden md:flex items-center bg-[#FAFAF9] border-b border-[#E8E8E5] px-5 py-2.5 gap-6">
        <div className="h-3 w-20 bg-[#ECECE8] rounded" />
        <div className="h-3 w-12 bg-[#ECECE8] rounded ml-auto" />
        <div className="h-3 w-16 bg-[#ECECE8] rounded" />
        <div className="h-3 w-24 bg-[#ECECE8] rounded" />
        <div className="h-3 w-14 bg-[#ECECE8] rounded ml-auto" />
      </div>
      {[...Array(6)].map((_, idx) => (
        <div
          key={idx}
          className="px-5 py-3.5 flex items-center justify-between gap-4 animate-pulse"
        >
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="w-7 h-7 rounded-full bg-[#F0F0EC] shrink-0" />
            <div className="h-3.5 bg-[#F0F0EC] rounded w-36" />
          </div>
          <div className="hidden sm:block h-5 w-16 bg-[#F0F0EC] rounded" />
          <div className="hidden md:block h-5 w-24 bg-[#F0F0EC] rounded" />
          <div className="hidden lg:flex gap-1.5">
            <div className="h-5 w-16 bg-[#F0F0EC] rounded" />
            <div className="h-5 w-14 bg-[#F0F0EC] rounded" />
          </div>
          <div className="h-6 w-16 bg-[#F0F0EC] rounded" />
        </div>
      ))}
    </div>
  );
}
