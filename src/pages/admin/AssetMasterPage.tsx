import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Progress } from '../../components/ui/progress';
import { 
  Search, 
  Filter,
  QrCode,
  MapPin,
  List,
  Map,
  History,
  Edit,
  AlertTriangle,
  CheckCircle,
  Clock,
  Wrench,
} from 'lucide-react';
import { useAssetMasterController } from '../../hooks/useAdminControllers';

const AssetMasterPage: React.FC = () => {
  const {
    assets,
    allAssets,
    isLoading,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    healthFilter,
    setHealthFilter,
    viewMode,
    setViewMode,
    pagination,
    handlePageChange,
    generateQRCode,
  } = useAssetMasterController();

  const [selectedAsset, setSelectedAsset] = useState<any>(null);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isQROpen, setIsQROpen] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState('');

  const getHealthColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getHealthBg = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 50) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'inactive': return <Clock className="h-4 w-4 text-gray-600" />;
      case 'maintenance': return <Wrench className="h-4 w-4 text-blue-600" />;
      case 'decommissioned': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      default: return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      case 'maintenance': return 'bg-blue-100 text-blue-800';
      case 'decommissioned': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleGenerateQR = async (asset: any) => {
    const url = await generateQRCode(asset.assetId);
    setQrCodeUrl(url);
    setSelectedAsset(asset);
    setIsQROpen(true);
  };

  const isWarrantyExpiringSoon = (warrantyExpiry: string) => {
    const expiry = new Date(warrantyExpiry);
    const now = new Date();
    const daysUntilExpiry = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= 90 && daysUntilExpiry > 0;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Asset Master</h1>
          <p className="text-muted-foreground mt-1">Central registry of all assets with health monitoring</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setViewMode('list')}
          >
            <List className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'map' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setViewMode('map')}
          >
            <Map className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Assets</p>
                <p className="text-3xl font-bold">{allAssets.length}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <MapPin className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-3xl font-bold text-green-600">{allAssets.filter(a => a.status === 'active').length}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Health &lt; 50%</p>
                <p className="text-3xl font-bold text-red-600">{allAssets.filter(a => a.healthScore < 50).length}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Under Maintenance</p>
                <p className="text-3xl font-bold text-blue-600">{allAssets.filter(a => a.status === 'maintenance').length}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Wrench className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by Asset ID, Serial No, or Location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="maintenance">Under Maintenance</SelectItem>
                <SelectItem value="decommissioned">Decommissioned</SelectItem>
              </SelectContent>
            </Select>
            <Select 
              value={healthFilter?.toString() || 'all'} 
              onValueChange={(v) => setHealthFilter(v === 'all' ? null : parseInt(v))}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Health Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Health Levels</SelectItem>
                <SelectItem value="50">Health &lt; 50%</SelectItem>
                <SelectItem value="70">Health &lt; 70%</SelectItem>
                <SelectItem value="80">Health &lt; 80%</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Asset List View */}
      {viewMode === 'list' && (
        <Card>
          <CardHeader>
            <CardTitle>Asset Registry</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Asset ID</th>
                    <th className="text-left py-3 px-4">Serial No</th>
                    <th className="text-left py-3 px-4">Location</th>
                    <th className="text-left py-3 px-4">Make / Model</th>
                    <th className="text-center py-3 px-4">Health Score</th>
                    <th className="text-center py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Last Service</th>
                    <th className="text-right py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {assets.map((asset) => (
                    <tr key={asset.id} className="border-b hover:bg-muted/50">
                      <td className="py-3 px-4">
                        <span className="font-medium">{asset.assetId}</span>
                        {isWarrantyExpiringSoon(asset.warrantyExpiry) && (
                          <Badge variant="outline" className="ml-2 text-orange-600 border-orange-300">
                            Warranty Expiring
                          </Badge>
                        )}
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">{asset.serialNumber}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{asset.location}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium">{asset.make}</p>
                          <p className="text-xs text-muted-foreground">{asset.model}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex flex-col items-center gap-1">
                          <span className={`text-lg font-bold ${getHealthColor(asset.healthScore)}`}>
                            {asset.healthScore}%
                          </span>
                          <Progress 
                            value={asset.healthScore} 
                            className={`h-2 w-16 ${getHealthBg(asset.healthScore)}`}
                          />
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <Badge className={getStatusBadge(asset.status)}>
                          <span className="flex items-center gap-1">
                            {getStatusIcon(asset.status)}
                            {asset.status}
                          </span>
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-sm">
                        {new Date(asset.lastServiceDate).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setSelectedAsset(asset);
                              setIsHistoryOpen(true);
                            }}
                          >
                            <History className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleGenerateQR(asset)}
                          >
                            <QrCode className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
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
      )}

      {/* Map View */}
      {viewMode === 'map' && (
        <Card>
          <CardHeader>
            <CardTitle>Asset Map View</CardTitle>
            <CardDescription>Geographic distribution of assets</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-96 bg-muted/50 rounded-lg flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <Map className="h-16 w-16 mx-auto mb-4" />
                <p className="text-lg font-medium">Map Integration</p>
                <p className="text-sm">Integrate with Google Maps or Mapbox to show asset locations</p>
                <p className="text-xs mt-2">Assets with coordinates: {allAssets.filter(a => a.latitude && a.longitude).length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* History Dialog */}
      <Dialog open={isHistoryOpen} onOpenChange={setIsHistoryOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Asset History - {selectedAsset?.assetId}</DialogTitle>
          </DialogHeader>
          {selectedAsset && (
            <div className="space-y-4 py-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Serial No:</span>
                    <span className="ml-2 font-medium">{selectedAsset.serialNumber}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Make/Model:</span>
                    <span className="ml-2 font-medium">{selectedAsset.make} {selectedAsset.model}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Location:</span>
                    <span className="ml-2 font-medium">{selectedAsset.location}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Installation:</span>
                    <span className="ml-2 font-medium">{new Date(selectedAsset.installationDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3">Service History</h4>
                <div className="space-y-3">
                  {[
                    { date: '2024-03-05', action: 'Oil Analysis', technician: 'Mike Chen', status: 'Completed' },
                    { date: '2024-02-10', action: 'Preventive Maintenance', technician: 'Sarah Johnson', status: 'Completed' },
                    { date: '2024-01-15', action: 'Visual Inspection', technician: 'John Smith', status: 'Completed' },
                  ].map((history, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 rounded">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium">{history.action}</p>
                          <p className="text-xs text-muted-foreground">{history.technician}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm">{history.date}</p>
                        <Badge variant="secondary">{history.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsHistoryOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* QR Code Dialog */}
      <Dialog open={isQROpen} onOpenChange={setIsQROpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>QR Code - {selectedAsset?.assetId}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center py-6">
            {qrCodeUrl && (
              <img src={qrCodeUrl} alt="QR Code" className="w-48 h-48" />
            )}
            <p className="text-sm text-muted-foreground mt-4">
              Scan this QR code to access asset information
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsQROpen(false)}>Close</Button>
            <Button onClick={() => {
              const link = document.createElement('a');
              link.href = qrCodeUrl;
              link.download = `qr-${selectedAsset?.assetId}.png`;
              link.click();
            }}>
              Download QR
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AssetMasterPage;
