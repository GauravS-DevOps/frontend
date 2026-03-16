// pages/SparePartsManagementPage.tsx

import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import dayjs from 'dayjs';
import { Plus, Search, Download, Filter, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import {
  SparePartTable,
  SparePartForm,
  SparePartStatsComponent,
  useSparePartFilters,
} from '@/features/spare-parts';

import { mockSpareParts, calculateSparePartStats } from '@/mocks/spare-parts.mock.service';
import { SparePart, SparePartFormData, SPARE_PART_CATEGORIES, StockFilter } from '@/types/spare-parts.types';
import { PaginationData } from '@/types/table.types';

export function SparePartsManagementPage() {
  const navigate = useNavigate();
  const [spareParts, setSpareParts] = useState<SparePart[]>(mockSpareParts);
  
  const {
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    stockFilter,
    setStockFilter,
    sortConfig,
    setSortConfig,
    filteredSpareParts,
  } = useSparePartFilters(spareParts);

  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    items_per_page: 10,
    total_records: mockSpareParts.length,
    total_pages: Math.ceil(mockSpareParts.length / 10),
  });

  // Modal states
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedPart, setSelectedPart] = useState<SparePart | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Calculate stats
  const stats = useMemo(() => calculateSparePartStats(spareParts), [spareParts]);

  // Paginated spare parts
  const paginatedSpareParts = useMemo(() => {
    const start = (pagination.page - 1) * pagination.items_per_page;
    const end = start + pagination.items_per_page;
    return filteredSpareParts.slice(start, end);
  }, [filteredSpareParts, pagination]);

  // Update pagination when filters change
  useEffect(() => {
    setPagination((prev) => ({
      ...prev,
      total_records: filteredSpareParts.length,
      total_pages: Math.ceil(filteredSpareParts.length / prev.items_per_page),
      page: 1,
    }));
  }, [filteredSpareParts.length]);

  const handlePageChange = (page: number, items_per_page: number) => {
    setPagination((prev:any) => ({
      ...prev,
      page,
      items_per_page,
      total_pages: Math.ceil(prev.total_records / items_per_page),
    }));
  };

  const handleView = (part: SparePart) => {
    navigate(`/spare-parts-managment/${part.id}`);
  };

  const handleEdit = (part: SparePart) => {
    setSelectedPart(part);
    setIsEditModalOpen(true);
  };

  const handleDelete = (part: SparePart) => {
    setSelectedPart(part);
    setIsDeleteModalOpen(true);
  };

  const handleCreateSubmit = (data: SparePartFormData) => {
    setIsLoading(true);
    setTimeout(() => {
      const newPart: SparePart = {
        id: `sp-${Date.now()}`,
        ...data,
        current_stock: 0,
        created_at: dayjs().toISOString(),
        updated_at: dayjs().toISOString(),
      };
      setSpareParts((prev) => [newPart, ...prev]);
      setIsLoading(false);
      setIsCreateModalOpen(false);
    }, 500);
  };

  const handleEditSubmit = (data: SparePartFormData) => {
    if (!selectedPart) return;
    setIsLoading(true);
    setTimeout(() => {
      setSpareParts((prev) =>
        prev.map((part) =>
          part.id === selectedPart.id
            ? { ...part, ...data, updated_at: dayjs().toISOString() }
            : part
        )
      );
      setIsLoading(false);
      setIsEditModalOpen(false);
      setSelectedPart(null);
    }, 500);
  };

  const handleDeleteConfirm = () => {
    if (!selectedPart) return;
    setIsLoading(true);
    setTimeout(() => {
      setSpareParts((prev) => prev.filter((part) => part.id !== selectedPart.id));
      setIsLoading(false);
      setIsDeleteModalOpen(false);
      setSelectedPart(null);
    }, 500);
  };

  return (
    <div className="space-y-6" data-testid="spare-parts-management-page">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        data-testid="page-header"
      >
        <div>
          <h1 
            className="text-2xl font-bold text-foreground flex items-center gap-2"
            data-testid="page-title"
          >
            <Package className="h-7 w-7" />
            Spare Parts Management
          </h1>
          <p 
            className="text-muted-foreground mt-1"
            data-testid="page-description"
          >
            Manage spare parts inventory and track stock levels
          </p>
        </div>
        <div className="flex gap-2" data-testid="page-actions">
          <Button 
            variant="outline" 
            size="sm"
            data-testid="btn-export"
          >
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button 
            size="sm" 
            onClick={() => setIsCreateModalOpen(true)}
            data-testid="btn-add-spare-part"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Spare Part
          </Button>
        </div>
      </motion.div>

      {/* Stats Dashboard */}
      <SparePartStatsComponent stats={stats} />

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        data-testid="filters-section"
      >
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative md:col-span-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, code, or supplier..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                  data-testid="input-search"
                />
              </div>
              <Select 
                value={categoryFilter} 
                onValueChange={setCategoryFilter}
              >
                <SelectTrigger data-testid="filter-category">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" data-testid="filter-category-all">
                    All Categories
                  </SelectItem>
                  {SPARE_PART_CATEGORIES.map((cat) => (
                    <SelectItem 
                      key={cat.value} 
                      value={cat.value}
                      data-testid={`filter-category-${cat.value}`}
                    >
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select 
                value={stockFilter} 
                onValueChange={(v) => setStockFilter(v as StockFilter)}
              >
                <SelectTrigger data-testid="filter-stock">
                  <SelectValue placeholder="Stock Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" data-testid="filter-stock-all">
                    All Stock Levels
                  </SelectItem>
                  <SelectItem value="in_stock" data-testid="filter-stock-in">
                    In Stock
                  </SelectItem>
                  <SelectItem value="low_stock" data-testid="filter-stock-low">
                    Low Stock
                  </SelectItem>
                  <SelectItem value="out_of_stock" data-testid="filter-stock-out">
                    Out of Stock
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        data-testid="table-section"
      >
        <SparePartTable
          spareParts={paginatedSpareParts}
          pagination={{
            ...pagination,
            total_records: filteredSpareParts.length,
            total_pages: Math.ceil(filteredSpareParts.length / pagination.items_per_page),
          }}
          onPageChange={handlePageChange}
          sortConfig={sortConfig}
          onSortChange={setSortConfig}
          loading={false}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </motion.div>

      {/* Create Modal */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent 
          className="max-w-2xl max-h-[90vh] overflow-y-auto"
          data-testid="modal-create"
        >
          <DialogHeader>
            <DialogTitle data-testid="modal-create-title">
              Add New Spare Part
            </DialogTitle>
          </DialogHeader>
          <SparePartForm
            onSubmit={handleCreateSubmit}
            onCancel={() => setIsCreateModalOpen(false)}
            isLoading={isLoading}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent 
          className="max-w-2xl max-h-[90vh] overflow-y-auto"
          data-testid="modal-edit"
        >
          <DialogHeader>
            <DialogTitle data-testid="modal-edit-title">
              Edit Spare Part
            </DialogTitle>
          </DialogHeader>
          <SparePartForm
            initialData={selectedPart}
            onSubmit={handleEditSubmit}
            onCancel={() => {
              setIsEditModalOpen(false);
              setSelectedPart(null);
            }}
            isLoading={isLoading}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Modal */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent 
          className="max-w-md"
          data-testid="modal-delete"
        >
          <DialogHeader>
            <DialogTitle data-testid="modal-delete-title">
              Delete Spare Part
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-muted-foreground" data-testid="delete-message">
              Are you sure you want to delete{' '}
              <span className="font-medium text-foreground">
                {selectedPart?.part_name}
              </span>?
              This action cannot be undone.
            </p>
            <div 
              className="flex justify-end gap-3"
              data-testid="delete-actions"
            >
              <Button
                variant="outline"
                onClick={() => {
                  setIsDeleteModalOpen(false);
                  setSelectedPart(null);
                }}
                data-testid="btn-delete-cancel"
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleDeleteConfirm}
                disabled={isLoading}
                data-testid="btn-delete-confirm"
              >
                {isLoading ? 'Deleting...' : 'Delete'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default SparePartsManagementPage;