import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import dayjs from 'dayjs';
import {
  Plus,
  Search,
  RefreshCw,
  Building2,
  Globe,
  Circle as CircleIcon,
  GitBranch,
  Layers,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  DiscomTable,
  ZoneTable,
  CircleTable,
  DivisionTable,
  SubDivisionTable,
  FeederTable,
} from '@/features/hierarchy/components/HierarchyTables';
import { DiscomForm } from '@/features/hierarchy/components/DiscomForm';
import { ZoneForm } from '@/features/hierarchy/components/ZoneForm';
import { CircleForm } from '@/features/hierarchy/components/CircleForm';
import { DivisionForm } from '@/features/hierarchy/components/DivisionForm';
import { SubDivisionForm } from '@/features/hierarchy/components/SubDivisionForm';
import { FeederForm } from '@/features/hierarchy/components/FeederForm';
import {
  Discom,
  Zone,
  Circle,
  Division,
  SubDivision,
  Feeder,
  HierarchyTabType,
  DiscomFormData,
  ZoneFormData,
  CircleFormData,
  DivisionFormData,
  SubDivisionFormData,
  FeederFormData,
} from '@/types/hierarchy.types';
import {
  mockDiscoms,
  mockZones,
  mockCircles,
  mockDivisions,
  mockSubDivisions,
  mockFeeders,
} from '@/mocks/hierarchy.mock.service';
import { formatDate } from '@/features/hierarchy/hierarchy.utils';

type TabConfig = {
  id: HierarchyTabType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
};

const tabs: TabConfig[] = [
  { id: 'discom', label: 'Discom', icon: Building2, description: 'Manage distribution companies' },
  { id: 'zone', label: 'Zone', icon: Globe, description: 'Manage zones' },
  { id: 'circle', label: 'Circle', icon: CircleIcon, description: 'Manage circles' },
  { id: 'division', label: 'Division', icon: GitBranch, description: 'Manage divisions' },
  { id: 'subdivision', label: 'Sub-Division', icon: Layers, description: 'Manage sub-divisions' },
  { id: 'feeder', label: 'Feeder', icon: Zap, description: 'Manage feeders' },
];

export function HierarchyManagementPage() {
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

  // Get current tab config
  const currentTab = tabs.find((t) => t.id === activeTab) || tabs[0];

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

  // Handlers
  const handleView = (item: unknown) => {
    setSelectedItem(item);
    setIsViewModalOpen(true);
  };

  const handleEdit = (item: unknown) => {
    setSelectedItem(item);
    setIsEditModalOpen(true);
  };

  const handleDelete = (item: unknown) => {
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
    }
  };

  const handleRefresh = () => {
    setSearchQuery('');
  };

  // Form submission handlers
  const handleCreateDiscom = async (data: DiscomFormData) => {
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
  };

  const handleUpdateDiscom = async (data: DiscomFormData) => {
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
  };

  // Similar handlers for Zone, Circle, Division, SubDivision, Feeder...
  // (Following same pattern)

  const handleCreateZone = async (data: ZoneFormData) => {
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
  };

  const handleUpdateZone = async (data: ZoneFormData) => {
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
  };

  // Get item details for view modal
  const getItemDetails = () => {
    if (!selectedItem) return null;

    switch (activeTab) {
      case 'discom': {
        const item = selectedItem as Discom;
        return [
          { label: 'Name', value: item.name },
          { label: 'Code', value: item.code || '-' },
          { label: 'System Code', value: item.systemCode },
          { label: 'Address', value: item.address || '-' },
          { label: 'Status', value: item.isActive ? 'Active' : 'Inactive' },
          { label: 'Created', value: formatDate(item.createdAt) },
        ];
      }
      case 'zone': {
        const item = selectedItem as Zone;
        const discom = discoms.find((d) => d.id === item.discomId);
        return [
          { label: 'Name', value: item.name || '-' },
          { label: 'Code', value: item.code || '-' },
          { label: 'System Code', value: item.systemCode },
          { label: 'Discom', value: discom?.name || item.discomId },
          { label: 'Created', value: formatDate(item.createdAt) },
        ];
      }
      case 'circle': {
        const item = selectedItem as Circle;
        const discom = discoms.find((d) => d.id === item.discomId);
        const zone = zones.find((d) => d.id === item.zoneId);
        return [
          { label: 'Name', value: item.name || '-' },
          { label: 'Code', value: item.code || '-' },
          { label: 'System Code', value: item.systemCode },
          { label: 'Discom', value: discom?.name || item.discomId },
          { label: 'Zone', value: zone?.name || zone?.id },
          { label: 'Created', value: formatDate(item.createdAt) },
        ];
      }
      // Similar for other types...
      default:
        return null;
    }
  };

  // Render form based on active tab
  const renderForm = (isEdit: boolean = false) => {
    const onCancel = () => {
      if (isEdit) {
        setIsEditModalOpen(false);
        setSelectedItem(null);
      } else {
        setIsCreateModalOpen(false);
      }
    };

    switch (activeTab) {
      case 'discom':
        return (
          <DiscomForm
            initialData={isEdit ? (selectedItem as Discom) : null}
            onSubmit={isEdit ? handleUpdateDiscom : handleCreateDiscom}
            onCancel={onCancel}
            isLoading={isSubmitting}
          />
        );
      case 'zone':
        return (
          <ZoneForm
            initialData={isEdit ? (selectedItem as Zone) : null}
            discoms={discoms}
            onSubmit={isEdit ? handleUpdateZone : handleCreateZone}
            onCancel={onCancel}
            isLoading={isSubmitting}
          />
        );
      case 'circle':
        return (
          <CircleForm
            initialData={isEdit ? (selectedItem as Circle) : null}
            discoms={discoms}
            zones={zones}
            onSubmit={isEdit ? handleUpdateZone : handleCreateZone}
            onCancel={onCancel}
            isLoading={isSubmitting}
          />
        );

      // Similar for Circle, Division, SubDivision, Feeder...
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6" data-testid="hierarchy-management-page">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1
            className="text-2xl font-bold text-[hsl(var(--foreground))]"
            data-testid="hierarchy-page-title"
          >
            Hierarchy Management
          </h1>
          <p className="text-[hsl(var(--muted-foreground))] mt-1">
            Manage organizational hierarchy: Discom → Zone → Circle → Division → Sub-Division → Feeder
          </p>
        </div>
      </motion.div>

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as HierarchyTabType)}
        data-testid="hierarchy-tabs"
      >
        <TabsList className="w-full justify-start flex-wrap h-auto gap-1 p-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="flex items-center gap-2 data-[state=active]:bg-[hsl(var(--primary))] data-[state=active]:text-[hsl(var(--primary-foreground))]"
                data-testid={`hierarchy-tab-${tab.id}`}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mt-6 space-y-4"
          >
            {/* Actions Bar */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--muted-foreground))]" />
                <Input
                  placeholder={`Search ${currentTab.label.toLowerCase()}s...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="hierarchy-search-input"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleRefresh}
                  title="Refresh"
                  data-testid="hierarchy-refresh-btn"
                >
                  <RefreshCw className="h-4 w-4" />
                </Button>
                <Button
                  onClick={() => setIsCreateModalOpen(true)}
                  data-testid="hierarchy-add-btn"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add {currentTab.label}
                </Button>
              </div>
            </div>

            {/* Tables */}
            <TabsContent value="discom" className="mt-0">
              <DiscomTable
                data={filteredDiscoms}
                loading={false}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </TabsContent>

            <TabsContent value="zone" className="mt-0">
              <ZoneTable
                data={filteredZones}
                loading={false}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </TabsContent>

            <TabsContent value="circle" className="mt-0">
              <CircleTable
                data={filteredCircles}
                loading={false}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </TabsContent>

            <TabsContent value="division" className="mt-0">
              <DivisionTable
                data={filteredDivisions}
                loading={false}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </TabsContent>

            <TabsContent value="subdivision" className="mt-0">
              <SubDivisionTable
                data={filteredSubDivisions}
                loading={false}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </TabsContent>

            <TabsContent value="feeder" className="mt-0">
              <FeederTable
                data={filteredFeeders}
                loading={false}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </TabsContent>
          </motion.div>
        </AnimatePresence>
      </Tabs>

      {/* View Details Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent
          className="max-w-lg max-h-[80vh] overflow-y-auto"
          data-testid="hierarchy-view-modal"
        >
          <DialogHeader>
            <DialogTitle className="text-xl capitalize">{activeTab} Details</DialogTitle>
            <DialogDescription>View detailed information</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            {getItemDetails()?.map((detail, idx) => (
              <div
                key={idx}
                className="flex justify-between items-start py-2 border-b border-[hsl(var(--border))] last:border-0"
              >
                <span className="text-sm text-[hsl(var(--muted-foreground))]">
                  {detail.label}
                </span>
                <span className="text-sm font-medium text-[hsl(var(--foreground))] text-right max-w-[60%]">
                  {detail.value}
                </span>
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button
              variant="outline"
              onClick={() => setIsViewModalOpen(false)}
              data-testid="hierarchy-view-close-btn"
            >
              Close
            </Button>
            <Button
              onClick={() => {
                setIsViewModalOpen(false);
                handleEdit(selectedItem);
              }}
              data-testid="hierarchy-view-edit-btn"
            >
              Edit
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Modal */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent
          className="max-w-2xl max-h-[90vh] overflow-y-auto"
          data-testid="hierarchy-create-modal"
        >
          <DialogHeader>
            <DialogTitle className="text-xl">Create {currentTab.label}</DialogTitle>
            <DialogDescription>{currentTab.description}</DialogDescription>
          </DialogHeader>
          {renderForm(false)}
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog
        open={isEditModalOpen}
        onOpenChange={(open) => {
          setIsEditModalOpen(open);
          if (!open) setSelectedItem(null);
        }}
      >
        <DialogContent
          className="max-w-2xl max-h-[90vh] overflow-y-auto"
          data-testid="hierarchy-edit-modal"
        >
          <DialogHeader>
            <DialogTitle className="text-xl">Edit {currentTab.label}</DialogTitle>
            <DialogDescription>
              Update {currentTab.label.toLowerCase()} information
            </DialogDescription>
          </DialogHeader>
          {renderForm(true)}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default HierarchyManagementPage;