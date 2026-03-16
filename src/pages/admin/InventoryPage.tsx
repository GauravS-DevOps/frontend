import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { 
  Package, 
  AlertTriangle, 
  Search, 
  Plus, 
  Filter,
  TrendingDown,
  History,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { useInventoryController } from '../../hooks/useAdminControllers';

const InventoryPage: React.FC = () => {
  const {
    inventory,
    lowStockItems,
    consumptionLog,
    isLoading,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    stockFilter,
    setStockFilter,
    pagination,
    handlePageChange,
    addStock,
  } = useInventoryController();

  const [isAddPartOpen, setIsAddPartOpen] = useState(false);
  const [isAddStockOpen, setIsAddStockOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [stockQuantity, setStockQuantity] = useState(0);

  const getStockStatus = (current: number, reorder: number) => {
    if (current === 0) return { label: 'Out of Stock', color: 'bg-red-100 text-red-800' };
    if (current <= reorder) return { label: 'Low Stock', color: 'bg-yellow-100 text-yellow-800' };
    return { label: 'In Stock', color: 'bg-green-100 text-green-800' };
  };

  const handleAddStock = async () => {
    if (selectedItem && stockQuantity > 0) {
      await addStock(selectedItem.id, stockQuantity);
      setIsAddStockOpen(false);
      setSelectedItem(null);
      setStockQuantity(0);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Inventory & Spare Parts</h1>
          <p className="text-muted-foreground mt-1">Manage spare parts catalog and track stock levels</p>
        </div>
        <Button onClick={() => setIsAddPartOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Part
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Items</p>
                <p className="text-3xl font-bold">{pagination.total_records}</p>
              </div>
              <Package className="h-10 w-10 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Low Stock Items</p>
                <p className="text-3xl font-bold text-yellow-600">{lowStockItems.length}</p>
              </div>
              <TrendingDown className="h-10 w-10 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Out of Stock</p>
                <p className="text-3xl font-bold text-red-600">{inventory.filter(i => i.currentStock === 0).length}</p>
              </div>
              <AlertTriangle className="h-10 w-10 text-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Value</p>
                <p className="text-3xl font-bold">${inventory.reduce((acc, i) => acc + (i.currentStock * i.unitCost), 0).toLocaleString()}</p>
              </div>
              <ArrowUpRight className="h-10 w-10 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="catalog" className="space-y-6">
        <TabsList>
          <TabsTrigger value="catalog">Parts Catalog</TabsTrigger>
          <TabsTrigger value="low-stock">
            Low Stock Alerts
            {lowStockItems.length > 0 && (
              <Badge variant="destructive" className="ml-2">{lowStockItems.length}</Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="consumption">Consumption Log</TabsTrigger>
        </TabsList>

        {/* Parts Catalog */}
        <TabsContent value="catalog">
          {/* Filters */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name or SKU..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-[180px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Consumables">Consumables</SelectItem>
                    <SelectItem value="Fluids">Fluids</SelectItem>
                    <SelectItem value="Gaskets">Gaskets</SelectItem>
                    <SelectItem value="Electrical">Electrical</SelectItem>
                    <SelectItem value="Valves">Valves</SelectItem>
                    <SelectItem value="Gauges">Gauges</SelectItem>
                    <SelectItem value="Motors">Motors</SelectItem>
                    <SelectItem value="Contacts">Contacts</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={stockFilter} onValueChange={setStockFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Stock Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Stock Levels</SelectItem>
                    <SelectItem value="low">Low Stock</SelectItem>
                    <SelectItem value="out">Out of Stock</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Inventory Table */}
          <Card>
            <CardHeader>
              <CardTitle>Parts Catalog</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Item Name</th>
                      <th className="text-left py-3 px-4">SKU</th>
                      <th className="text-left py-3 px-4">Category</th>
                      <th className="text-center py-3 px-4">Stock</th>
                      <th className="text-center py-3 px-4">Reorder Level</th>
                      <th className="text-right py-3 px-4">Unit Cost</th>
                      <th className="text-center py-3 px-4">Status</th>
                      <th className="text-right py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inventory.map((item) => {
                      const status = getStockStatus(item.currentStock, item.reorderLevel);
                      return (
                        <tr key={item.id} className="border-b hover:bg-muted/50">
                          <td className="py-3 px-4 font-medium">{item.itemName}</td>
                          <td className="py-3 px-4 text-muted-foreground">{item.skuCode}</td>
                          <td className="py-3 px-4">{item.category}</td>
                          <td className="py-3 px-4 text-center font-medium">{item.currentStock}</td>
                          <td className="py-3 px-4 text-center text-muted-foreground">{item.reorderLevel}</td>
                          <td className="py-3 px-4 text-right">${item.unitCost.toFixed(2)}</td>
                          <td className="py-3 px-4 text-center">
                            <Badge className={status.color}>{status.label}</Badge>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setSelectedItem(item);
                                setIsAddStockOpen(true);
                              }}
                            >
                              <Plus className="h-4 w-4 mr-1" />
                              Add Stock
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between mt-4">
                <span className="text-sm text-muted-foreground">
                  Showing {((pagination.page - 1) * pagination.items_per_page) + 1} to {Math.min(pagination.page * pagination.items_per_page, pagination.total_records)} of {pagination.total_records}
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(pagination.page - 1, pagination.items_per_page)}
                    disabled={pagination.page === 1}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(pagination.page + 1, pagination.items_per_page)}
                    disabled={pagination.page >= pagination.total_pages}
                  >
                    Next
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Low Stock Alerts */}
        <TabsContent value="low-stock">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-yellow-500" />
                Low Stock Alerts
              </CardTitle>
              <CardDescription>Items that need to be restocked soon</CardDescription>
            </CardHeader>
            <CardContent>
              {lowStockItems.length > 0 ? (
                <div className="space-y-3">
                  {lowStockItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 border rounded-lg border-l-4 border-l-yellow-500"
                    >
                      <div>
                        <h4 className="font-medium">{item.itemName}</h4>
                        <p className="text-sm text-muted-foreground">{item.skuCode} • {item.category}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-2xl font-bold text-yellow-600">{item.currentStock}</p>
                          <p className="text-xs text-muted-foreground">of {item.reorderLevel} min</p>
                        </div>
                        <Button
                          onClick={() => {
                            setSelectedItem(item);
                            setIsAddStockOpen(true);
                          }}
                        >
                          Restock
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Package className="h-12 w-12 mx-auto mb-4" />
                  <p>All items are well stocked</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Consumption Log */}
        <TabsContent value="consumption">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                Consumption Log
              </CardTitle>
              <CardDescription>Track who used what parts on which assets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Date</th>
                      <th className="text-left py-3 px-4">Item</th>
                      <th className="text-center py-3 px-4">Quantity</th>
                      <th className="text-left py-3 px-4">Used By</th>
                      <th className="text-left py-3 px-4">Asset</th>
                      <th className="text-left py-3 px-4">Reason</th>
                    </tr>
                  </thead>
                  <tbody>
                    {consumptionLog.map((log) => (
                      <tr key={log.id} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4">{new Date(log.date).toLocaleDateString()}</td>
                        <td className="py-3 px-4 font-medium">{log.itemName}</td>
                        <td className="py-3 px-4 text-center">
                          <Badge variant="secondary">
                            <ArrowDownRight className="h-3 w-3 mr-1" />
                            {log.quantity}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">{log.usedBy}</td>
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium">{log.assetId}</p>
                            <p className="text-xs text-muted-foreground">{log.assetName}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4">{log.reason}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add Stock Dialog */}
      <Dialog open={isAddStockOpen} onOpenChange={setIsAddStockOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Stock</DialogTitle>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-4 py-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium">{selectedItem.itemName}</h4>
                <p className="text-sm text-muted-foreground">{selectedItem.skuCode}</p>
                <p className="text-sm mt-2">Current Stock: <span className="font-medium">{selectedItem.currentStock}</span></p>
              </div>
              <div>
                <Label>Quantity to Add</Label>
                <Input
                  type="number"
                  value={stockQuantity}
                  onChange={(e) => setStockQuantity(parseInt(e.target.value) || 0)}
                  min={1}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddStockOpen(false)}>Cancel</Button>
            <Button onClick={handleAddStock} disabled={isLoading || stockQuantity <= 0}>
              Add Stock
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Part Dialog */}
      <Dialog open={isAddPartOpen} onOpenChange={setIsAddPartOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Part</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Item Name</Label>
              <Input placeholder="e.g., Silica Gel Breather" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>SKU Code</Label>
                <Input placeholder="e.g., SKU-00001" />
              </div>
              <div>
                <Label>Category</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Consumables">Consumables</SelectItem>
                    <SelectItem value="Fluids">Fluids</SelectItem>
                    <SelectItem value="Gaskets">Gaskets</SelectItem>
                    <SelectItem value="Electrical">Electrical</SelectItem>
                    <SelectItem value="Valves">Valves</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label>Initial Stock</Label>
                <Input type="number" placeholder="0" />
              </div>
              <div>
                <Label>Reorder Level</Label>
                <Input type="number" placeholder="20" />
              </div>
              <div>
                <Label>Unit Cost ($)</Label>
                <Input type="number" placeholder="0.00" step="0.01" />
              </div>
            </div>
            <div>
              <Label>Location</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Warehouse A">Warehouse A</SelectItem>
                  <SelectItem value="Warehouse B">Warehouse B</SelectItem>
                  <SelectItem value="Site Storage">Site Storage</SelectItem>
                  <SelectItem value="Main Depot">Main Depot</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddPartOpen(false)}>Cancel</Button>
            <Button>Add Part</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default InventoryPage;
