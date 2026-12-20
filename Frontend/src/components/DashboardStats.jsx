import React from 'react';

export default function DashboardStats({ students, loading }) {
  const totalStudents = students.length;
  const classXICount = students.filter((s) => s.class === 'XI').length;
  const classXIICount = students.filter((s) => s.class === 'XII').length;
  const differentStreamsCount = new Set(students.map((s) => s.stream)).size;

  const metrics = [
    {
      label: 'Total Students',
      value: totalStudents,
      sublabel: 'Active directory records',
    },
    {
      label: 'Class XI',
      value: classXICount,
      sublabel: 'First-year cohort',
    },
    {
      label: 'Class XII',
      value: classXIICount,
      sublabel: 'Graduating cohort',
    },
    {
      label: 'Different Streams',
      value: differentStreamsCount,
      sublabel: 'Represented tracks',
    },
  ];

  return (
    <section
      aria-label="Student Metrics"
      className="bg-[#FFFFFF] border border-[#E8E8E5] rounded-lg overflow-hidden"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => {
          const borderClasses = [
            // Mobile 2x2 grid hairline dividers + Desktop 4-col vertical dividers
            index % 2 === 0 ? 'border-r border-[#E8E8E5]' : 'lg:border-r lg:border-[#E8E8E5]',
            index < 2 ? 'border-b border-[#E8E8E5] lg:border-b-0' : '',
            index === 3 ? 'lg:border-r-0' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <div key={metric.label} className={`px-5 py-4 ${borderClasses}`}>
              <p className="text-[12px] font-medium text-[#777A80]">{metric.label}</p>
              {loading ? (
                <div className="h-7 w-12 bg-[#F3F3F0] rounded animate-pulse mt-1.5" />
              ) : (
                <p className="text-[24px] leading-tight font-medium tracking-[-0.02em] text-[#202124] tabular-nums mt-1">
                  {metric.value}
                </p>
              )}
              <p className="text-[11px] text-[#777A80]/80 mt-1">{metric.sublabel}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
