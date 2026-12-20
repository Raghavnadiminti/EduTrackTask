import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Plus,
  RotateCcw,
  AlertCircle,
  LayoutList,
  LayoutGrid,
} from 'lucide-react';
import { studentApi } from './services/api';
import { CLASS_OPTIONS, STREAM_OPTIONS } from './utils/constants';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import DashboardStats from './components/DashboardStats';
import SearchBar from './components/SearchBar';
import FilterDropdown from './components/FilterDropdown';
import StudentTable from './components/StudentTable';
import StudentCard from './components/StudentCard';
import StudentForm from './components/StudentForm';
import DeleteConfirmationModal from './components/DeleteConfirmationModal';
import StudentDetailModal from './components/StudentDetailModal';
import LoadingSkeleton from './components/LoadingSkeleton';
import EmptyState from './components/EmptyState';
import ToastNotification from './components/ToastNotification';

const PAGE_META = {
  students: {
    breadcrumb: 'Students',
    title: 'Students',
    description: 'Manage student profiles, academic streams and career interests.',
  },
  dashboard: {
    breadcrumb: 'Overview',
    title: 'Overview',
    description: 'Cohort distribution across classes and academic streams.',
  },
  settings: {
    breadcrumb: 'Settings',
    title: 'Settings',
    description: 'Configure workspace preferences and academic directory defaults.',
  },
};

export default function App() {
  const [activeTab, setActiveTab] = useState('students');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'grid'

  // Data state
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);

  // Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState('All');
  const [streamFilter, setStreamFilter] = useState('All');

  // Drawer / Modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const [deletingStudent, setDeletingStudent] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [viewingStudent, setViewingStudent] = useState(null);

  // Toast notifications
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((title, message = '', type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      setFetchError(null);
      const response = await studentApi.getAll();
      setStudents(response.data || []);
    } catch (err) {
      setFetchError(err.message || 'Unable to reach the EduTrack server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSearch =
        !searchQuery.trim() ||
        student.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
      const matchesClass = classFilter === 'All' || student.class === classFilter;
      const matchesStream = streamFilter === 'All' || student.stream === streamFilter;
      return matchesSearch && matchesClass && matchesStream;
    });
  }, [students, searchQuery, classFilter, streamFilter]);

  const streamBreakdown = useMemo(() => {
    return STREAM_OPTIONS.map((stream) => {
      const inStream = students.filter((s) => s.stream === stream);
      const xi = inStream.filter((s) => s.class === 'XI').length;
      const xii = inStream.filter((s) => s.class === 'XII').length;
      return {
        stream,
        total: inStream.length,
        xi,
        xii,
      };
    });
  }, [students]);

  const hasActiveFilters =
    Boolean(searchQuery.trim()) || classFilter !== 'All' || streamFilter !== 'All';

  const handleResetFilters = () => {
    setSearchQuery('');
    setClassFilter('All');
    setStreamFilter('All');
  };

  const handleOpenAddModal = () => {
    setEditingStudent(null);
    setIsFormOpen(true);
  };

  const handleOpenEditModal = (student) => {
    setEditingStudent(student);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    try {
      setIsSaving(true);
      if (editingStudent) {
        const res = await studentApi.update(editingStudent._id, formData);
        setStudents((prev) =>
          prev.map((s) => (s._id === editingStudent._id ? res.data : s))
        );
        addToast('Student updated', `${res.data.name} saved.`);
      } else {
        const res = await studentApi.create(formData);
        setStudents((prev) => [res.data, ...prev]);
        addToast('Student added', `${res.data.name} added to directory.`);
      }
      setIsFormOpen(false);
      setEditingStudent(null);
    } catch (err) {
      addToast(
        editingStudent ? 'Update failed' : 'Create failed',
        err.message,
        'error'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingStudent) return;
    try {
      setIsDeleting(true);
      await studentApi.remove(deletingStudent._id);
      setStudents((prev) => prev.filter((s) => s._id !== deletingStudent._id));
      addToast('Student deleted', `${deletingStudent.name} was removed.`);
      setDeletingStudent(null);
    } catch (err) {
      addToast('Delete failed', err.message, 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  const meta = PAGE_META[activeTab] || PAGE_META.students;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F7F7F5] text-[#202124]">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenAddModal={handleOpenAddModal}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar
          onOpenSidebar={() => setSidebarOpen(true)}
          onOpenAddModal={handleOpenAddModal}
        />

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6">
          {/* Editorial Page Header */}
          <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[12px] text-[#777A80] flex items-center gap-1.5 mb-1">
                <span>Workspace</span>
                <span className="text-[#D4D4CF]">/</span>
                <span className="text-[#202124] font-medium">{meta.breadcrumb}</span>
              </p>
              <h1 className="text-[22px] font-medium tracking-[-0.02em] text-[#202124] leading-tight">
                {meta.title}
              </h1>
              <p className="text-[13px] text-[#777A80] mt-1">{meta.description}</p>
            </div>

            {activeTab !== 'settings' && (
              <button
                type="button"
                onClick={handleOpenAddModal}
                className="hidden sm:inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-md text-[13px] font-medium text-white bg-[#635BDB] hover:bg-[#534AC7] transition-colors shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" strokeWidth={2} />
                Add Student
              </button>
            )}
          </header>

          {activeTab === 'settings' ? (
            <section className="bg-[#FFFFFF] border border-[#E8E8E5] rounded-lg divide-y divide-[#E8E8E5] max-w-2xl">
              <div className="px-5 py-4">
                <h2 className="text-[14px] font-medium text-[#202124]">
                  Academic Configuration
                </h2>
                <p className="text-[12px] text-[#777A80] mt-0.5">
                  System defaults for senior secondary student records.
                </p>
              </div>
              <div className="px-5 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[13px] font-medium text-[#202124]">
                    Institution Workspace
                  </p>
                  <p className="text-[12px] text-[#777A80]">
                    Active EduTrack directory label
                  </p>
                </div>
                <span className="text-[12px] font-medium text-[#202124] bg-[#F7F7F5] border border-[#E8E8E5] px-2.5 py-1 rounded">
                  EduTrack Senior Secondary
                </span>
              </div>
              <div className="px-5 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[13px] font-medium text-[#202124]">
                    Supported Classes
                  </p>
                  <p className="text-[12px] text-[#777A80]">
                    Enforced by server validation schema
                  </p>
                </div>
                <span className="text-[12px] font-medium text-[#202124] bg-[#F7F7F5] border border-[#E8E8E5] px-2.5 py-1 rounded">
                  Class XI, Class XII
                </span>
              </div>
              <div className="px-5 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[13px] font-medium text-[#202124]">
                    Academic Streams
                  </p>
                  <p className="text-[12px] text-[#777A80]">
                    Available specialization tracks
                  </p>
                </div>
                <span className="text-[12px] font-medium text-[#777A80] text-right">
                  Science PCM, Science PCB, Commerce, Arts/Humanities
                </span>
              </div>
            </section>
          ) : (
            <>
              {/* Horizontal Metrics Strip */}
              <DashboardStats students={students} loading={loading} />

              {/* Overview Stream Breakdown */}
              {activeTab === 'dashboard' && (
                <section
                  aria-label="Stream Breakdown"
                  className="bg-[#FFFFFF] border border-[#E8E8E5] rounded-lg overflow-hidden"
                >
                  <div className="px-5 py-3.5 border-b border-[#E8E8E5] flex items-center justify-between">
                    <h2 className="text-[13px] font-medium text-[#202124]">
                      Distribution by Stream
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('students')}
                      className="text-[12px] font-medium text-[#635BDB] hover:underline cursor-pointer"
                    >
                      Open Directory
                    </button>
                  </div>
                  <div className="divide-y divide-[#E8E8E5]">
                    {streamBreakdown.map((row) => (
                      <div
                        key={row.stream}
                        className="px-5 py-3 flex items-center justify-between gap-4 text-[13px]"
                      >
                        <span className="font-medium text-[#202124]">
                          {row.stream}
                        </span>
                        <div className="flex items-center gap-6 text-[12px] text-[#777A80] tabular-nums">
                          <span>XI: {row.xi}</span>
                          <span>XII: {row.xii}</span>
                          <span className="font-medium text-[#202124] w-14 text-right">
                            {row.total} total
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Student Directory Centerpiece */}
              <section
                aria-label="Student Directory"
                className="bg-[#FFFFFF] border border-[#E8E8E5] rounded-lg overflow-hidden"
              >
                {/* Refined Toolbar */}
                <div className="p-4 border-b border-[#E8E8E5] flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 flex-1">
                    <SearchBar
                      value={searchQuery}
                      onChange={setSearchQuery}
                      placeholder="Search students by name..."
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <FilterDropdown
                        label="Class"
                        value={classFilter}
                        onChange={setClassFilter}
                        options={CLASS_OPTIONS}
                      />
                      <FilterDropdown
                        label="Stream"
                        value={streamFilter}
                        onChange={setStreamFilter}
                        options={STREAM_OPTIONS}
                      />
                      {hasActiveFilters && (
                        <button
                          type="button"
                          onClick={handleResetFilters}
                          className="h-9 px-2.5 rounded-md text-[12px] font-medium text-[#777A80] hover:text-[#202124] bg-[#F7F7F5] border border-[#E8E8E5] hover:bg-[#EFEFEA] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
                          Clear
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Desktop View Controls & Result Count */}
                  <div className="hidden md:flex items-center gap-3 shrink-0">
                    <span className="text-[12px] text-[#777A80] tabular-nums">
                      {filteredStudents.length}{' '}
                      {filteredStudents.length === 1 ? 'student' : 'students'}
                    </span>
                    <div
                      className="inline-flex items-center p-0.5 rounded-md bg-[#F7F7F5] border border-[#E8E8E5]"
                      role="group"
                      aria-label="View mode"
                    >
                      <button
                        type="button"
                        onClick={() => setViewMode('table')}
                        className={`p-1.5 rounded transition-colors cursor-pointer ${
                          viewMode === 'table'
                            ? 'bg-[#FFFFFF] text-[#202124] shadow-[0_1px_1px_rgba(0,0,0,0.04)]'
                            : 'text-[#777A80] hover:text-[#202124]'
                        }`}
                        title="Table view"
                        aria-label="Table view"
                      >
                        <LayoutList className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode('grid')}
                        className={`p-1.5 rounded transition-colors cursor-pointer ${
                          viewMode === 'grid'
                            ? 'bg-[#FFFFFF] text-[#202124] shadow-[0_1px_1px_rgba(0,0,0,0.04)]'
                            : 'text-[#777A80] hover:text-[#202124]'
                        }`}
                        title="Card view"
                        aria-label="Card view"
                      >
                        <LayoutGrid className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Error State */}
                {fetchError && (
                  <div className="m-4 p-3.5 rounded-md bg-red-50/70 border border-red-200 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5 text-red-800">
                      <AlertCircle
                        className="w-4 h-4 text-red-600 shrink-0"
                        strokeWidth={1.75}
                      />
                      <div>
                        <p className="text-[13px] font-medium">
                          Unable to load student directory
                        </p>
                        <p className="text-[12px] text-red-600">{fetchError}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={fetchStudents}
                      className="h-8 px-3 rounded-md text-[12px] font-medium bg-[#FFFFFF] text-red-700 border border-red-200 hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
                    >
                      Retry
                    </button>
                  </div>
                )}

                {/* Directory Content */}
                {loading ? (
                  <LoadingSkeleton />
                ) : filteredStudents.length === 0 ? (
                  <EmptyState
                    hasFilters={hasActiveFilters}
                    onResetFilters={handleResetFilters}
                    onAddStudent={handleOpenAddModal}
                  />
                ) : (
                  <>
                    {/* Desktop: Table or Grid depending on viewMode */}
                    {viewMode === 'table' ? (
                      <div className="hidden md:block">
                        <StudentTable
                          students={filteredStudents}
                          onEdit={handleOpenEditModal}
                          onDelete={setDeletingStudent}
                          onView={setViewingStudent}
                        />
                      </div>
                    ) : (
                      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 bg-[#FAFAF9]">
                        {filteredStudents.map((student) => (
                          <StudentCard
                            key={student._id}
                            student={student}
                            onEdit={handleOpenEditModal}
                            onDelete={setDeletingStudent}
                            onView={setViewingStudent}
                          />
                        ))}
                      </div>
                    )}

                    {/* Mobile: Always Card List */}
                    <div className="md:hidden p-3 space-y-2.5 bg-[#FAFAF9]">
                      {filteredStudents.map((student) => (
                        <StudentCard
                          key={student._id}
                          student={student}
                          onEdit={handleOpenEditModal}
                          onDelete={setDeletingStudent}
                          onView={setViewingStudent}
                        />
                      ))}
                    </div>
                  </>
                )}
              </section>
            </>
          )}
        </main>
      </div>

      {/* Add / Edit Slide-over Drawer */}
      <StudentForm
        isOpen={isFormOpen}
        onClose={() => {
          if (!isSaving) {
            setIsFormOpen(false);
            setEditingStudent(null);
          }
        }}
        onSubmit={handleFormSubmit}
        initialData={editingStudent}
        isSaving={isSaving}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmationModal
        student={deletingStudent}
        isOpen={Boolean(deletingStudent)}
        onClose={() => {
          if (!isDeleting) setDeletingStudent(null);
        }}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
      />

      {/* View Student Details Modal */}
      <StudentDetailModal
        student={viewingStudent}
        isOpen={Boolean(viewingStudent)}
        onClose={() => setViewingStudent(null)}
        onEdit={handleOpenEditModal}
      />

      {/* Toast Notifications */}
      <ToastNotification toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
