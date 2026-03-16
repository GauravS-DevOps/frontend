// features/stores/pages/StoreDetailsPage.tsx

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Edit,
  MapPin,
  User,
  Calendar,
  Package,
  Building2,
  Zap,
  Plus,
  Search,
  Trash2,
  RefreshCw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';

// Feature imports
import { useStores, Store, STORES_ERROR_MESSAGES } from '@/features/store-managment';
import ComponentErrorBoundary from '@/components/ui/custom/ComponentErrorBoundary';

import { Transformer } from '@/types/transformers.types'

// ============================================
// Types
// ============================================
interface StoreDetailsState {
  store: Store | null;
  loading: boolean;
  error: string | null;
}

// ============================================
// Loading Skeleton
// ============================================
function StoreDetailsSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header Skeleton */}
      <div className="flex items-center gap-4">
        <Skeleton className="h-10 w-10 rounded" />
        <div className="space-y-2">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>

      {/* Cards Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-40" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ============================================
// Info Card Component
// ============================================
interface InfoItemProps {
  label: string;
  value: string | React.ReactNode;
}

function InfoItem({ label, value }: InfoItemProps) {
  return (
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="font-medium">{value || '-'}</p>
    </div>
  );
}

// ============================================
// Main Component
// ============================================
export function StoreDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // ============================================
  // State
  // ============================================
  const [storeState, setStoreState] = useState<StoreDetailsState>({
    store: null,
    loading: true,
    error: null,
  });
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');

  // Transformer state
  const [transformers, setTransformers] = useState<Transformer[]>([]);
  const [availableTransformers, setAvailableTransformers] = useState<Transformer[]>([]);
  const [isAddTransformerModalOpen, setIsAddTransformerModalOpen] = useState(false);
  const [isViewTransformerModalOpen, setIsViewTransformerModalOpen] = useState(false);
  const [selectedTransformer, setSelectedTransformer] = useState<Transformer | null>(null);
  const [selectedTransformerToAdd, setSelectedTransformerToAdd] = useState<string>('');

  // ============================================
  // Hooks
  // ============================================
  const { getStoreById } = useStores();

  // ============================================
  // Load Store Data
  // ============================================
  const loadStore = useCallback(async () => {
    if (!id) return;

    setStoreState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const store = await getStoreById(id);
      if (store) {
        setStoreState({ store, loading: false, error: null });
        // TODO: Load transformers for this store
        // const storeTransformers = await transformerService.getByStoreId(id);
        // setTransformers(storeTransformers);
      } else {
        setStoreState({
          store: null,
          loading: false,
          error: 'Store not found',
        });
      }
    } catch (err) {
      setStoreState({
        store: null,
        loading: false,
        error: 'Failed to load store details',
      });
    }
  }, [id, getStoreById]);

  useEffect(() => {
    loadStore();
  }, [loadStore]);

  // ============================================
  // Computed Values
  // ============================================
  const { store, loading, error } = storeState;

  const storeTransformers = useMemo(() => {
    return transformers.filter((t: any) => t.warehouseId === id);
  }, [transformers, id]);

  const filteredTransformers = useMemo(() => {
    if (!searchQuery) return storeTransformers;
    const query = searchQuery.toLowerCase();
    return storeTransformers.filter(
      (t: any) =>
        t.name?.toLowerCase().includes(query) ||
        t.code?.toLowerCase().includes(query) ||
        t.systemCode?.toLowerCase().includes(query) ||
        t.serialNumber?.toLowerCase().includes(query)
    );
  }, [storeTransformers, searchQuery]);

  // ============================================
  // Transformer Handlers
  // ============================================
  const handleViewTransformer = (transformer: Transformer) => {
    setSelectedTransformer(transformer);
    setIsViewTransformerModalOpen(true);
  };

  const handleEditTransformer = (transformer: any) => {
    navigate(`/hierarchy?tab=transformer&edit=${transformer.id}`);
  };

  const handleDeleteTransformer = (transformer: any) => {
    if (confirm('Are you sure you want to remove this transformer from the store?')) {
      setTransformers((prev) =>
        prev.map((t: any) =>
          t.id === transformer._id ? { ...t, warehouseId: undefined } : t
        )
      );
    }
  };

  const handleAddTransformer = () => {
    if (selectedTransformerToAdd && id) {
      setTransformers((prev) =>
        prev.map((t: any) =>
          t.id === selectedTransformerToAdd ? { ...t, warehouseId: id } : t
        )
      );
      setSelectedTransformerToAdd('');
      setIsAddTransformerModalOpen(false);
    }
  };

  // ============================================
  // Render - Loading State
  // ============================================
  if (loading) {
    return <StoreDetailsSkeleton />;
  }

  // ============================================
  // Render - Error State
  // ============================================
  if (error || !store) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh]">
        <h2 className="text-xl font-semibold text-foreground">
          {error || 'Store not found'}
        </h2>
        <p className="text-muted-foreground mt-2">
          The store you're looking for doesn't exist or couldn't be loaded.
        </p>
        <Button className="mt-4" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Stores
        </Button>
      </div>
    );
  }

  // ============================================
  // Render - Main Content
  // ============================================
  return (
    <div className="space-y-6" data-testid="store-details-page">
      {/* ==================== Header ==================== */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate(-1)}
            data-testid="back-btn"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-foreground">{store.name}</h1>
              <Badge variant={store.is_active ? 'default' : 'secondary'}>
                {store.is_active ? 'Active' : 'Inactive'}
              </Badge>
            </div>
            <p className="text-muted-foreground mt-1">
              {store.code} • {store.store_type || 'N/A'}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={loadStore}
            data-testid="refresh-btn"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button
            onClick={() => navigate(`/stores/${id}/edit`)}
            data-testid="edit-store-btn"
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit Store
          </Button>
        </div>
      </motion.div>

      {/* ==================== Tabs ==================== */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="transformers">
            Transformers ({storeTransformers.length})
          </TabsTrigger>
        </TabsList>

        {/* ==================== Overview Tab ==================== */}
        <TabsContent value="overview" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Basic Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <InfoItem label="Store Code" value={store.code} />
                    <InfoItem label="Store Type" value={store.store_type || '-'} />
                    <InfoItem
                      label="Capacity"
                      value={
                        store.capacity_units
                          ? `${store.capacity_units.toLocaleString()} units`
                          : '-'
                      }
                    />
                    <InfoItem
                      label="Status"
                      value={
                        <Badge variant={store.is_active ? 'default' : 'secondary'}>
                          {store.is_active ? 'Active' : 'Inactive'}
                        </Badge>
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Location
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <InfoItem label="Address" value={store.location || 'Not specified'} />
                  {store.latitude && store.longitude && (
                    <div className="grid grid-cols-2 gap-4">
                      <InfoItem label="Latitude" value={String(store.latitude)} />
                      <InfoItem label="Longitude" value={String(store.longitude)} />
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Manager */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Manager
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-medium">{store.manager_name || 'Not assigned'}</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Hierarchy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    Hierarchy
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Zone</span>
                    <span className="font-medium">{store.zone_name || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Circle</span>
                    <span className="font-medium">{store.circle_name || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Division</span>
                    <span className="font-medium">{store.division_name || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Sub-Division</span>
                    <span className="font-medium">{store.sub_division_name || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Sub-Station</span>
                    <span className="font-medium">{store.sub_station_name || '-'}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Timestamps */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="lg:col-span-2"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Timestamps
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <InfoItem
                      label="Created At"
                      value={new Date(store.created_at).toLocaleString()}
                    />
                    <InfoItem
                      label="Updated At"
                      value={new Date(store.updated_at).toLocaleString()}
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </TabsContent>

        {/* ==================== Transformers Tab ==================== */}
        {/* <TabsContent value="transformers" className="mt-6 space-y-6">
          
          <TransformerStats transformers={storeTransformers} />

        
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search transformers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button onClick={() => setIsAddTransformerModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Transformer
            </Button>
          </div>

        
          <ComponentErrorBoundary
            isLoading={false}
            error={null}
            onRetry={() => { }}
            skeletonType="table"
            skeletonConfig={{ rows: 5, columns: 6 }}
            isEmpty={filteredTransformers.length === 0}
            emptyComponent={
              <div className="flex flex-col items-center justify-center py-12 border rounded-lg bg-card">
                <Zap className="h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold">No transformers found</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {searchQuery
                    ? 'Try adjusting your search'
                    : 'Add transformers to this store'}
                </p>
                {!searchQuery && (
                  <Button
                    className="mt-4"
                    onClick={() => setIsAddTransformerModalOpen(true)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Transformer
                  </Button>
                )}
              </div>
            }
          >
            <TransformerTable
              data={filteredTransformers}
              loading={false}
              onView={handleViewTransformer}
              onEdit={handleEditTransformer}
              onDelete={handleDeleteTransformer}
            />
          </ComponentErrorBoundary>
        </TabsContent> */}
      </Tabs>

      {/* ==================== Add Transformer Modal ==================== */}
      <Dialog
        open={isAddTransformerModalOpen}
        onOpenChange={setIsAddTransformerModalOpen}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add Transformer to Store</DialogTitle>
            <DialogDescription>
              Select a transformer to add to this store. Only transformers not
              assigned to any warehouse are shown.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {availableTransformers.length === 0 ? (
              <div className="text-center py-8">
                <Zap className="h-12 w-12 mx-auto text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">
                  No available transformers. All transformers are already assigned
                  to warehouses.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <label className="text-sm font-medium">Select Transformer</label>
                <Select
                  value={selectedTransformerToAdd}
                  onValueChange={setSelectedTransformerToAdd}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a transformer" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableTransformers.map((t: any) => (
                      <SelectItem key={t.id} value={t.id}>
                        {t.name} ({t.systemCode}) - {t.capacity || 'N/A'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setIsAddTransformerModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddTransformer}
              disabled={
                !selectedTransformerToAdd || availableTransformers.length === 0
              }
            >
              Add Transformer
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ==================== View Transformer Modal ==================== */}
      <Dialog
        open={isViewTransformerModalOpen}
        onOpenChange={setIsViewTransformerModalOpen}
      >
        <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Transformer Details</DialogTitle>
            <DialogDescription>View detailed transformer information</DialogDescription>
          </DialogHeader>
          {selectedTransformer && (
            <div className="space-y-3">
              {[
                { label: 'Name', value: selectedTransformer.name },
                { label: 'Code', value: selectedTransformer.code },
                { label: 'System Code', value: selectedTransformer.systemCode },
                { label: 'Serial Number', value: selectedTransformer.serialNumber },
                { label: 'Model Number', value: selectedTransformer.modelNumber },
                { label: 'Capacity', value: selectedTransformer.capacity },
                {
                  label: 'Health',
                  value:
                    selectedTransformer.health !== null
                      ? `${selectedTransformer.health}%`
                      : '-',
                },
                { label: 'Primary Voltage', value: selectedTransformer.primaryVoltage },
                { label: 'Secondary Voltage', value: selectedTransformer.secondaryVoltage },
                { label: 'Frequency', value: selectedTransformer.frequency },
                { label: 'Cooling Type', value: selectedTransformer.coolingType },
                { label: 'Insulation Class', value: selectedTransformer.insulationClass },
                { label: 'Vector Group', value: selectedTransformer.vectorGroup },
                {
                  label: 'Warranty Expiry',
                  value: selectedTransformer.warrantyExpiry
                    ? new Date(selectedTransformer.warrantyExpiry).toLocaleDateString()
                    : '-',
                },
                { label: 'Blockchain ID', value: selectedTransformer.blockchainId },
              ].map((detail, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-start py-2 border-b border-border last:border-0"
                >
                  <span className="text-sm text-muted-foreground">{detail.label}</span>
                  <span className="text-sm font-medium text-right max-w-[60%]">
                    {detail.value || '-'}
                  </span>
                </div>
              ))}
            </div>
          )}
          <div className="flex justify-end gap-2 mt-4">
            <Button
              variant="destructive"
              onClick={() => {
                if (selectedTransformer) {
                  handleDeleteTransformer(selectedTransformer);
                  setIsViewTransformerModalOpen(false);
                }
              }}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Remove from Store
            </Button>
            <Button
              variant="outline"
              onClick={() => setIsViewTransformerModalOpen(false)}
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default StoreDetailsPage;