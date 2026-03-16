// pages/SparePartDetailsPage.tsx

import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import dayjs from 'dayjs';
import {
  ArrowLeft,
  Edit,
  Trash2,
  Package,
  Tag,
  IndianRupee,
  Warehouse,
  User,
  Phone,
  FileText,
  Calendar,
  AlertTriangle,
  CheckCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  History,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

import { SparePartForm } from '@/features/spare-parts';
import { 
  getCategoryLabel, 
  getUnitLabel, 
  formatCurrency, 
  formatDate 
} from '@/features/spare-parts/spare-parts.utils';
import { mockSpareParts, mockStockHistory } from '@/mocks/spare-parts.mock.service';
import { SparePart, SparePartFormData } from '@/types/spare-parts.types';

export function SparePartDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [spareParts, setSpareParts] = useState<SparePart[]>(mockSpareParts);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const sparePart = useMemo(() => {
    return spareParts.find((p) => p.id === id);
  }, [spareParts, id]);

  if (!sparePart) {
    return (
      <div 
        className="flex flex-col items-center justify-center py-12"
        data-testid="spare-part-not-found"
      >
        <Package className="h-16 w-16 text-muted-foreground" />
        <h2 className="mt-4 text-xl font-semibold">Spare Part Not Found</h2>
        <p className="text-muted-foreground mt-2">
          The spare part you're looking for doesn't exist.
        </p>
        <Button 
          className="mt-4" 
          onClick={() => navigate('/spare-parts')}
          data-testid="btn-back-to-list"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Spare Parts
        </Button>
      </div>
    );
  }

  const currentStock = sparePart.current_stock || 0;
  const minStock = sparePart.min_stock_level;
  const stockStatus = currentStock === 0 
    ? 'out_of_stock' 
    : currentStock <= minStock 
      ? 'low_stock' 
      : 'in_stock';

  const totalValue = currentStock * (sparePart.unit_price || 0);

  const handleEditSubmit = (data: SparePartFormData) => {
    setIsLoading(true);
    setTimeout(() => {
      setSpareParts((prev) =>
        prev.map((part) =>
          part.id === sparePart.id
            ? { ...part, ...data, updated_at: dayjs().toISOString() }
            : part
        )
      );
      setIsLoading(false);
      setIsEditModalOpen(false);
    }, 500);
  };

  const handleDeleteConfirm = () => {
    setIsLoading(true);
    setTimeout(() => {
      setSpareParts((prev) => prev.filter((part) => part.id !== sparePart.id));
      setIsLoading(false);
      setIsDeleteModalOpen(false);
      navigate('/spare-parts');
    }, 500);
  };

  return (
    <div className="space-y-6" data-testid="spare-part-details-page">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4"
        data-testid="details-header"
      >
        <div className="flex items-start gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate('/spare-parts')}
            data-testid="btn-back"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h1 
                className="text-2xl font-bold text-foreground"
                data-testid="detail-part-name"
              >
                {sparePart.part_name}
              </h1>
              <Badge 
                variant={sparePart.is_active ? 'default' : 'secondary'}
                data-testid="detail-status-badge"
              >
                {sparePart.is_active ? 'Active' : 'Inactive'}
              </Badge>
            </div>
            <p 
              className="text-muted-foreground mt-1"
              data-testid="detail-part-code"
            >
              {sparePart.part_code}
            </p>
          </div>
        </div>
        <div className="flex gap-2" data-testid="detail-actions">
          <Button 
            variant="outline" 
            onClick={() => setIsEditModalOpen(true)}
            data-testid="btn-edit"
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
          <Button 
            variant="destructive" 
            onClick={() => setIsDeleteModalOpen(true)}
            data-testid="btn-delete"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
        data-testid="quick-stats"
      >
        <Card data-testid="stat-current-stock">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Current Stock</p>
                <p 
                  className="text-2xl font-bold text-foreground"
                  data-testid="stat-current-stock-value"
                >
                  {currentStock} {getUnitLabel(sparePart.unit)}
                </p>
              </div>
              <div className={`p-2 rounded-lg ${
                stockStatus === 'in_stock' 
                  ? 'bg-green-100 dark:bg-green-900/30' 
                  : stockStatus === 'low_stock'
                    ? 'bg-yellow-100 dark:bg-yellow-900/30'
                    : 'bg-red-100 dark:bg-red-900/30'
              }`}>
                {stockStatus === 'in_stock' ? (
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                ) : stockStatus === 'low_stock' ? (
                  <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                )}
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Min level: {minStock} {getUnitLabel(sparePart.unit)}
            </p>
          </CardContent>
        </Card>

        <Card data-testid="stat-unit-price">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Unit Price</p>
                <p 
                  className="text-2xl font-bold text-foreground"
                  data-testid="stat-unit-price-value"
                >
                  {formatCurrency(sparePart.unit_price)}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                <IndianRupee className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Per {getUnitLabel(sparePart.unit).toLowerCase()}
            </p>
          </CardContent>
        </Card>

        <Card data-testid="stat-total-value">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Value</p>
                <p 
                  className="text-2xl font-bold text-foreground"
                  data-testid="stat-total-value-amount"
                >
                  {formatCurrency(totalValue)}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                <TrendingUp className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Based on current stock
            </p>
          </CardContent>
        </Card>

        <Card data-testid="stat-category">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Category</p>
                <p 
                  className="text-lg font-bold text-foreground"
                  data-testid="stat-category-value"
                >
                  {getCategoryLabel(sparePart.category)}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
                <Tag className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Unit: {getUnitLabel(sparePart.unit)}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Part Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card data-testid="part-information">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Package className="h-4 w-4" />
                Part Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div data-testid="info-part-code">
                  <p className="text-sm text-muted-foreground">Part Code</p>
                  <p className="font-medium text-foreground">{sparePart.part_code}</p>
                </div>
                <div data-testid="info-category">
                  <p className="text-sm text-muted-foreground">Category</p>
                  <p className="font-medium text-foreground">{getCategoryLabel(sparePart.category)}</p>
                </div>
                <div data-testid="info-unit">
                  <p className="text-sm text-muted-foreground">Unit of Measure</p>
                  <p className="font-medium text-foreground">{getUnitLabel(sparePart.unit)}</p>
                </div>
                <div data-testid="info-status">
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge variant={sparePart.is_active ? 'default' : 'secondary'}>
                    {sparePart.is_active ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
              </div>

              {sparePart.description && (
                <div className="pt-4 border-t" data-testid="info-description">
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Description
                  </p>
                  <p className="font-medium text-foreground mt-1">
                    {sparePart.description}
                  </p>
                </div>
              )}

              {sparePart.warehouse_name && (
                <div className="pt-4 border-t" data-testid="info-warehouse">
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Warehouse className="h-4 w-4" />
                    Warehouse
                  </p>
                  <p className="font-medium text-foreground mt-1">
                    {sparePart.warehouse_name}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div data-testid="info-created">
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Created At
                  </p>
                  <p className="font-medium text-foreground">
                    {formatDate(sparePart.created_at)}
                  </p>
                </div>
                <div data-testid="info-updated">
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Last Updated
                  </p>
                  <p className="font-medium text-foreground">
                    {formatDate(sparePart.updated_at)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Supplier Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card data-testid="supplier-information">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <User className="h-4 w-4" />
                Supplier Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {sparePart.supplier_name ? (
                <>
                  <div data-testid="supplier-name">
                    <p className="text-sm text-muted-foreground">Supplier Name</p>
                    <p className="font-medium text-foreground">{sparePart.supplier_name}</p>
                  </div>
                  {sparePart.supplier_contact && (
                    <div data-testid="supplier-contact">
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        Contact
                      </p>
                      <p className="font-medium text-foreground">{sparePart.supplier_contact}</p>
                    </div>
                  )}
                </>
              ) : (
                <p 
                  className="text-muted-foreground text-sm"
                  data-testid="supplier-empty"
                >
                  No supplier information available
                </p>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Stock History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card data-testid="stock-history">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <History className="h-4 w-4" />
              Stock Movement History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table 
                className="w-full"
                data-testid="stock-history-table"
              >
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Type</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Quantity</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Balance</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Reference</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">By</th>
                  </tr>
                </thead>
                <tbody>
                  {mockStockHistory.map((record) => (
                    <tr 
                      key={record.id} 
                      className="border-b last:border-b-0 hover:bg-muted/50"
                      data-testid={`stock-history-row-${record.id}`}
                    >
                      <td 
                        className="py-3 px-4 text-sm text-foreground"
                        data-testid={`stock-history-date-${record.id}`}
                      >
                        {formatDate(record.date)}
                      </td>
                      <td className="py-3 px-4">
                        <span 
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                            record.type === 'in'
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                              : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                          }`}
                          data-testid={`stock-history-type-${record.id}`}
                        >
                          {record.type === 'in' ? (
                            <TrendingUp className="h-3 w-3" />
                          ) : (
                            <TrendingDown className="h-3 w-3" />
                          )}
                          {record.type === 'in' ? 'Stock In' : 'Stock Out'}
                        </span>
                      </td>
                      <td 
                        className="py-3 px-4 text-sm font-medium text-foreground"
                        data-testid={`stock-history-qty-${record.id}`}
                      >
                        {record.type === 'in' ? '+' : '-'}{record.quantity}
                      </td>
                      <td 
                        className="py-3 px-4 text-sm text-foreground"
                        data-testid={`stock-history-balance-${record.id}`}
                      >
                        {record.balance}
                      </td>
                      <td 
                        className="py-3 px-4 text-sm text-muted-foreground"
                        data-testid={`stock-history-ref-${record.id}`}
                      >
                        {record.reference}
                      </td>
                      <td 
                        className="py-3 px-4 text-sm text-muted-foreground"
                        data-testid={`stock-history-by-${record.id}`}
                      >
                        {record.by}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Edit Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent 
          className="max-w-2xl max-h-[90vh] overflow-y-auto"
          data-testid="modal-edit-detail"
        >
          <DialogHeader>
            <DialogTitle>Edit Spare Part</DialogTitle>
          </DialogHeader>
          <SparePartForm
            initialData={sparePart}
            onSubmit={handleEditSubmit}
            onCancel={() => setIsEditModalOpen(false)}
            isLoading={isLoading}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Modal */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent 
          className="max-w-md"
          data-testid="modal-delete-detail"
        >
          <DialogHeader>
            <DialogTitle>Delete Spare Part</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-muted-foreground">
              Are you sure you want to delete{' '}
              <span className="font-medium text-foreground">{sparePart.part_name}</span>?
              This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setIsDeleteModalOpen(false)}
                data-testid="btn-delete-cancel-detail"
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleDeleteConfirm}
                disabled={isLoading}
                data-testid="btn-delete-confirm-detail"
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

export default SparePartDetailsPage;