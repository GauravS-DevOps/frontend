import { useState, useCallback, useMemo } from 'react';
import dayjs from 'dayjs';
import {
  Discom,
  Zone,
  Circle,
  Division,
  SubDivision,
  Feeder,
  Transformer,
  HierarchyTabType,
  DiscomFormData,
  ZoneFormData,
  CircleFormData,
  DivisionFormData,
  SubDivisionFormData,
  FeederFormData,
  TransformerFormData,
} from '@/types/hierarchy.types';
import {
  mockDiscoms,
  mockZones,
  mockCircles,
  mockDivisions,
  mockSubDivisions,
  mockFeeders,
  mockTransformers,
} from '@/mocks/hierarchy.mock.service';

export function useHierarchy() {
  const [activeTab, setActiveTab] = useState<HierarchyTabType>('discom');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<unknown>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Local state for data
  const [discoms, setDiscoms] = useState<Discom[]>(mockDiscoms);
  const [zones, setZones] = useState<Zone[]>(mockZones);
  const [circles, setCircles] = useState<Circle[]>(mockCircles);
  const [divisions, setDivisions] = useState<Division[]>(mockDivisions);
  const [subDivisions, setSubDivisions] = useState<SubDivision[]>(mockSubDivisions);
  const [feeders, setFeeders] = useState<Feeder[]>(mockFeeders);
  const [transformers, setTransformers] = useState<Transformer[]>(mockTransformers);

  // Filter data based on search
  const filteredDiscoms = useMemo(() => {
    if (!searchQuery) return discoms;
    const query = searchQuery.toLowerCase();
    return discoms.filter(
      (d) =>
        d.name.toLowerCase().includes(query) ||
        d.code?.toLowerCase().includes(query) ||
        d.systemCode.toLowerCase().includes(query)
    );
  }, [searchQuery, discoms]);

  const filteredZones = useMemo(() => {
    if (!searchQuery) return zones;
    const query = searchQuery.toLowerCase();
    return zones.filter(
      (z) =>
        z.name?.toLowerCase().includes(query) ||
        z.code?.toLowerCase().includes(query) ||
        z.systemCode.toLowerCase().includes(query)
    );
  }, [searchQuery, zones]);

  const filteredCircles = useMemo(() => {
    if (!searchQuery) return circles;
    const query = searchQuery.toLowerCase();
    return circles.filter(
      (c) =>
        c.name?.toLowerCase().includes(query) ||
        c.code?.toLowerCase().includes(query) ||
        c.systemCode.toLowerCase().includes(query)
    );
  }, [searchQuery, circles]);

  const filteredDivisions = useMemo(() => {
    if (!searchQuery) return divisions;
    const query = searchQuery.toLowerCase();
    return divisions.filter(
      (d) =>
        d.name?.toLowerCase().includes(query) ||
        d.code?.toLowerCase().includes(query) ||
        d.systemCode.toLowerCase().includes(query)
    );
  }, [searchQuery, divisions]);

  const filteredSubDivisions = useMemo(() => {
    if (!searchQuery) return subDivisions;
    const query = searchQuery.toLowerCase();
    return subDivisions.filter(
      (sd) =>
        sd.name?.toLowerCase().includes(query) ||
        sd.code?.toLowerCase().includes(query) ||
        sd.systemCode.toLowerCase().includes(query)
    );
  }, [searchQuery, subDivisions]);

  const filteredFeeders = useMemo(() => {
    if (!searchQuery) return feeders;
    const query = searchQuery.toLowerCase();
    return feeders.filter(
      (f) =>
        f.name?.toLowerCase().includes(query) ||
        f.code?.toLowerCase().includes(query) ||
        f.systemCode.toLowerCase().includes(query)
    );
  }, [searchQuery, feeders]);

  const filteredTransformers = useMemo(() => {
    if (!searchQuery) return transformers;
    const query = searchQuery.toLowerCase();
    return transformers.filter(
      (t) =>
        t.name?.toLowerCase().includes(query) ||
        t.code?.toLowerCase().includes(query) ||
        t.systemCode.toLowerCase().includes(query) ||
        t.serialNumber?.toLowerCase().includes(query)
    );
  }, [searchQuery, transformers]);

  // Handlers
  const handleView = useCallback((item: unknown) => {
    setSelectedItem(item);
    setIsViewModalOpen(true);
  }, []);

  const handleEdit = useCallback((item: unknown) => {
    setSelectedItem(item);
    setIsEditModalOpen(true);
  }, []);

  const handleDelete = useCallback(
    (item: unknown) => {
      if (!confirm('Are you sure you want to delete this item?')) return;

      const itemWithId = item as { id: string };
      switch (activeTab) {
        case 'discom':
          setDiscoms((prev) => prev.filter((d) => d.id !== itemWithId.id));
          break;
        case 'zone':
          setZones((prev) => prev.filter((z) => z.id !== itemWithId.id));
          break;
        case 'circle':
          setCircles((prev) => prev.filter((c) => c.id !== itemWithId.id));
          break;
        case 'division':
          setDivisions((prev) => prev.filter((d) => d.id !== itemWithId.id));
          break;
        case 'subdivision':
          setSubDivisions((prev) => prev.filter((sd) => sd.id !== itemWithId.id));
          break;
        case 'feeder':
          setFeeders((prev) => prev.filter((f) => f.id !== itemWithId.id));
          break;
        case 'transformer':
          setTransformers((prev) => prev.filter((t) => t.id !== itemWithId.id));
          break;
      }
    },
    [activeTab]
  );

  const handleRefresh = useCallback(() => {
    setSearchQuery('');
  }, []);

  // Create handlers
  const handleCreateDiscom = useCallback(async (data: DiscomFormData) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newDiscom: Discom = {
      id: `d-${dayjs().valueOf()}`,
      ...data,
      code: data.code || null,
      address: data.address || null,
      isActive: data.isActive ?? true,
      createdAt: dayjs().toDate(),
      updatedAt: dayjs().toDate(),
    };
    setDiscoms((prev) => [...prev, newDiscom]);
    setIsSubmitting(false);
    setIsCreateModalOpen(false);
  }, []);

  const handleUpdateDiscom = useCallback(
    async (data: DiscomFormData) => {
      setIsSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 500));
      const existing = selectedItem as Discom;
      setDiscoms((prev) =>
        prev.map((d) =>
          d.id === existing.id
            ? {
                ...d,
                ...data,
                code: data.code || null,
                address: data.address || null,
                updatedAt: dayjs().toDate(),
              }
            : d
        )
      );
      setIsSubmitting(false);
      setIsEditModalOpen(false);
      setSelectedItem(null);
    },
    [selectedItem]
  );

  const handleCreateZone = useCallback(async (data: ZoneFormData) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newZone: Zone = {
      id: `z-${dayjs().valueOf()}`,
      name: data.name,
      code: data.code || null,
      systemCode: data.systemCode,
      discomId: data.discomId,
      createdAt: dayjs().toDate(),
      updatedAt: dayjs().toDate(),
    };
    setZones((prev) => [...prev, newZone]);
    setIsSubmitting(false);
    setIsCreateModalOpen(false);
  }, []);

  const handleUpdateZone = useCallback(
    async (data: ZoneFormData) => {
      setIsSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 500));
      const existing = selectedItem as Zone;
      setZones((prev) =>
        prev.map((z) =>
          z.id === existing.id
            ? { ...z, ...data, code: data.code || null, updatedAt: dayjs().toDate() }
            : z
        )
      );
      setIsSubmitting(false);
      setIsEditModalOpen(false);
      setSelectedItem(null);
    },
    [selectedItem]
  );

  // Similar handlers for Circle, Division, SubDivision, Feeder, Transformer...
  // (Abbreviated for space - same pattern as above)

  return {
    // State
    activeTab,
    searchQuery,
    isCreateModalOpen,
    isEditModalOpen,
    isViewModalOpen,
    selectedItem,
    isSubmitting,

    // Data
    discoms,
    zones,
    circles,
    divisions,
    subDivisions,
    feeders,
    transformers,

    // Filtered Data
    filteredDiscoms,
    filteredZones,
    filteredCircles,
    filteredDivisions,
    filteredSubDivisions,
    filteredFeeders,
    filteredTransformers,

    // Setters
    setActiveTab,
    setSearchQuery,
    setIsCreateModalOpen,
    setIsEditModalOpen,
    setIsViewModalOpen,
    setSelectedItem,

    // Handlers
    handleView,
    handleEdit,
    handleDelete,
    handleRefresh,
    handleCreateDiscom,
    handleUpdateDiscom,
    handleCreateZone,
    handleUpdateZone,
    // ... other handlers
  };
}