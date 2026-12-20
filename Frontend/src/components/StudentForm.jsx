import React, { useState, useEffect } from 'react';
import { X, Plus, ChevronDown } from 'lucide-react';
import {
  CLASS_OPTIONS,
  STREAM_OPTIONS,
  SUGGESTED_INTERESTS,
} from '../utils/constants';

export default function StudentForm({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isSaving,
}) {
  const isEditing = Boolean(initialData);

  const [name, setName] = useState('');
  const [studentClass, setStudentClass] = useState('XI');
  const [stream, setStream] = useState('Science PCM');
  const [interests, setInterests] = useState([]);
  const [customInterest, setCustomInterest] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setName(initialData.name || '');
        setStudentClass(initialData.class || 'XI');
        setStream(initialData.stream || 'Science PCM');
        setInterests(
          Array.isArray(initialData.interests) ? initialData.interests : []
        );
      } else {
        setName('');
        setStudentClass('XI');
        setStream('Science PCM');
        setInterests([]);
      }
      setCustomInterest('');
      setErrors({});
    }
  }, [isOpen, initialData]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !isSaving) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSaving, onClose]);

  if (!isOpen) return null;

  const toggleInterest = (item) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleAddCustomInterest = (e) => {
    e?.preventDefault();
    const trimmed = customInterest.trim();
    if (!trimmed) return;
    if (!interests.some((i) => i.toLowerCase() === trimmed.toLowerCase())) {
      setInterests((prev) => [...prev, trimmed]);
    }
    setCustomInterest('');
  };

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) {
      newErrors.name = 'Student name is required';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    if (!studentClass) {
      newErrors.class = 'Class is required';
    }
    if (!stream) {
      newErrors.stream = 'Stream is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      name: name.trim(),
      class: studentClass,
      stream,
      interests,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#202124]/25 backdrop-blur-[1px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-form-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSaving) onClose();
      }}
    >
      <div className="w-full sm:max-w-[440px] bg-[#FFFFFF] h-full sm:border-l border-[#E8E8E5] flex flex-col animate-drawer-in">
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E8E8E5] flex items-start justify-between gap-4">
          <div>
            <h2
              id="student-form-title"
              className="text-[15px] font-medium tracking-[-0.01em] text-[#202124]"
            >
              {isEditing ? 'Edit Student' : 'Add Student'}
            </h2>
            <p className="text-[12px] text-[#777A80] mt-0.5">
              {isEditing
                ? 'Update student details, stream placement, and interests.'
                : 'Create a new student profile in the directory.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="p-1.5 -mr-1.5 rounded-md text-[#777A80] hover:text-[#202124] hover:bg-[#F7F7F5] transition-colors disabled:opacity-50 cursor-pointer"
            aria-label="Close drawer"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Form Body */}
        <form
          id="student-drawer-form"
          onSubmit={handleFormSubmit}
          className="flex-1 overflow-y-auto p-6 space-y-5"
        >
          {/* Student Name */}
          <div>
            <label
              htmlFor="student-name"
              className="block text-[12px] font-medium text-[#202124] mb-1.5"
            >
              Student Name <span className="text-red-500">*</span>
            </label>
            <input
              id="student-name"
              type="text"
              autoFocus
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="e.g. Aarav Sharma"
              className={`w-full h-9 px-3 text-[13px] rounded-md border bg-[#FFFFFF] text-[#202124] placeholder:text-[#777A80]/70 focus:outline-none focus:ring-2 transition-all ${
                errors.name
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15'
                  : 'border-[#E8E8E5] focus:border-[#635BDB] focus:ring-[#635BDB]/15'
              }`}
            />
            {errors.name && (
              <p className="text-[12px] text-red-600 mt-1.5">{errors.name}</p>
            )}
          </div>

          {/* Class & Stream */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="student-class"
                className="block text-[12px] font-medium text-[#202124] mb-1.5"
              >
                Class <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  id="student-class"
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value)}
                  className="w-full h-9 appearance-none pl-3 pr-8 text-[13px] rounded-md border border-[#E8E8E5] bg-[#FFFFFF] text-[#202124] focus:outline-none focus:border-[#635BDB] focus:ring-2 focus:ring-[#635BDB]/15 transition-all cursor-pointer"
                >
                  {CLASS_OPTIONS.map((cls) => (
                    <option key={cls} value={cls}>
                      Class {cls}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="w-3.5 h-3.5 text-[#777A80] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.75}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="student-stream"
                className="block text-[12px] font-medium text-[#202124] mb-1.5"
              >
                Stream <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  id="student-stream"
                  value={stream}
                  onChange={(e) => setStream(e.target.value)}
                  className="w-full h-9 appearance-none pl-3 pr-8 text-[13px] rounded-md border border-[#E8E8E5] bg-[#FFFFFF] text-[#202124] focus:outline-none focus:border-[#635BDB] focus:ring-2 focus:ring-[#635BDB]/15 transition-all cursor-pointer"
                >
                  {STREAM_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="w-3.5 h-3.5 text-[#777A80] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.75}
                />
              </div>
            </div>
          </div>

          {/* Areas of Interest */}
          <div className="pt-1">
            <label className="block text-[12px] font-medium text-[#202124] mb-1">
              Areas of Interest
            </label>
            <p className="text-[12px] text-[#777A80] mb-3">
              Select career domains or add custom tags.
            </p>

            {/* Suggested Tags */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {SUGGESTED_INTERESTS.map((item) => {
                const selected = interests.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleInterest(item)}
                    className={`h-7 px-2.5 rounded text-[12px] font-medium border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#F0EFFD] border-[#635BDB]/30 text-[#635BDB]'
                        : 'bg-[#FAFAF9] border-[#E8E8E5] text-[#777A80] hover:text-[#202124] hover:border-[#D4D4CF]'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            {/* Custom Tag Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={customInterest}
                onChange={(e) => setCustomInterest(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustomInterest();
                  }
                }}
                placeholder="Add custom interest..."
                className="flex-1 h-9 px-3 text-[13px] rounded-md border border-[#E8E8E5] bg-[#FFFFFF] text-[#202124] placeholder:text-[#777A80]/70 focus:outline-none focus:border-[#635BDB] focus:ring-2 focus:ring-[#635BDB]/15"
              />
              <button
                type="button"
                onClick={handleAddCustomInterest}
                className="h-9 px-3 rounded-md text-[12px] font-medium text-[#202124] bg-[#F7F7F5] border border-[#E8E8E5] hover:bg-[#EFEFEA] transition-colors inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-[#777A80]" strokeWidth={1.75} />
                Add
              </button>
            </div>

            {/* Selected Removable Tags */}
            {interests.length > 0 && (
              <div className="mt-4 pt-3.5 border-t border-[#E8E8E5]">
                <p className="text-[11px] font-medium uppercase tracking-[0.04em] text-[#777A80] mb-2">
                  Selected ({interests.length})
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {interests.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 pl-2 pr-1.5 py-0.5 rounded text-[12px] font-medium bg-[#F0EFFD] text-[#635BDB] border border-[#635BDB]/20"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => toggleInterest(tag)}
                        className="p-0.5 rounded hover:bg-[#635BDB]/10 text-[#635BDB]/75 hover:text-[#635BDB] transition-colors cursor-pointer"
                        aria-label={`Remove ${tag}`}
                      >
                        <X className="w-3 h-3" strokeWidth={2} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </form>

        {/* Drawer Footer */}
        <div className="px-6 py-4 border-t border-[#E8E8E5] bg-[#FAFAF9] flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="h-9 px-3.5 rounded-md text-[13px] font-medium text-[#202124] bg-[#FFFFFF] border border-[#E8E8E5] hover:bg-[#F7F7F5] transition-colors disabled:opacity-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="student-drawer-form"
            disabled={isSaving}
            className="h-9 px-4 rounded-md text-[13px] font-medium text-white bg-[#635BDB] hover:bg-[#534AC7] transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSaving ? 'Saving...' : isEditing ? 'Save Changes' : 'Save Student'}
          </button>
        </div>
      </div>
    </div>
  );
}
