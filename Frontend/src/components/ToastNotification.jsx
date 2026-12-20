import React from 'react';
import { Check, AlertCircle, X } from 'lucide-react';

export default function ToastNotification({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-xs w-full pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const isError = toast.type === 'error';
        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-2.5 px-3.5 py-3 rounded-lg bg-[#FFFFFF] border border-[#E8E8E5] shadow-md animate-fade-in"
          >
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                isError
                  ? 'bg-red-50 text-red-600'
                  : 'bg-[#F0EFFD] text-[#635BDB]'
              }`}
            >
              {isError ? (
                <AlertCircle className="w-3.5 h-3.5" strokeWidth={2} />
              ) : (
                <Check className="w-3.5 h-3.5" strokeWidth={2} />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-[#202124] leading-tight">
                {toast.title}
              </p>
              {toast.message && (
                <p className="text-[12px] text-[#777A80] mt-0.5 leading-snug">
                  {toast.message}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="text-[#777A80] hover:text-[#202124] p-0.5 rounded transition-colors cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
