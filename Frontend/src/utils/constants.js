export const CLASS_OPTIONS = ['XI', 'XII'];

export const STREAM_OPTIONS = [
  'Science PCM',
  'Science PCB',
  'Commerce',
  'Arts/Humanities',
];

export const SUGGESTED_INTERESTS = [
  'Engineering',
  'Medicine',
  'Technology',
  'Business',
  'Finance',
  'Design',
  'Law',
  'Research',
  'Government Services',
  'Entrepreneurship',
];

export const STREAM_BADGE_STYLES = {
  'Science PCM': 'bg-[#F0EFFD] text-[#635BDB] border-[#635BDB]/20',
  'Science PCB': 'bg-[#F7F7F5] text-[#202124] border-[#E8E8E5]',
  Commerce: 'bg-[#F7F7F5] text-[#202124] border-[#E8E8E5]',
  'Arts/Humanities': 'bg-[#F7F7F5] text-[#202124] border-[#E8E8E5]',
};

export const CLASS_BADGE_STYLES = {
  XI: 'bg-[#FAFAF9] text-[#777A80] border-[#E8E8E5]',
  XII: 'bg-[#F0EFFD]/70 text-[#635BDB] border-[#635BDB]/20',
};

export function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ST';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
