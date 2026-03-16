import { useState, useCallback } from 'react';
import { Task, HealthReport } from '../tasks.skip.types';

export function useTaskModals() {
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [healthReportModalOpen, setHealthReportModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [currentHealthReport, setCurrentHealthReport] = useState<HealthReport | undefined>(undefined);

  const openStatusModal = useCallback((task: Task) => {
    setSelectedTask(task);
    setStatusModalOpen(true);
  }, []);

  const closeStatusModal = useCallback(() => {
    setStatusModalOpen(false);
    setSelectedTask(null);
  }, []);

  const openHealthReportModal = useCallback((task: Task, report?: HealthReport) => {
    setSelectedTask(task);
    setCurrentHealthReport(report);
    setHealthReportModalOpen(true);
  }, []);

  const closeHealthReportModal = useCallback(() => {
    setHealthReportModalOpen(false);
    setSelectedTask(null);
    setCurrentHealthReport(undefined);
  }, []);

  const openDeleteModal = useCallback((task: Task) => {
    setSelectedTask(task);
    setDeleteModalOpen(true);
  }, []);

  const closeDeleteModal = useCallback(() => {
    setDeleteModalOpen(false);
    setSelectedTask(null);
  }, []);

  return {
    statusModalOpen,
    healthReportModalOpen,
    deleteModalOpen,
    selectedTask,
    currentHealthReport,
    openStatusModal,
    closeStatusModal,
    openHealthReportModal,
    closeHealthReportModal,
    openDeleteModal,
    closeDeleteModal
  };
}