import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Search, Wrench, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AssetSearchResult } from '../../tasks.types';
import dayjs from '@/lib/dayjs';

interface AssetSelectionSectionProps {
  selectedAssetId: string;
  assets: AssetSearchResult[];
  onSelect: (assetId: string) => void;
}

export function AssetSelectionSection({ 
  selectedAssetId, 
  assets, 
  onSelect 
}: AssetSelectionSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAssets = assets.filter(a => 
    a.assetCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.locationAddress.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedAsset = assets.find(a => a._id === selectedAssetId);

  return (
    <Card className="bg-card border-border" data-testid="asset-selection-section">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Wrench className="h-5 w-5 text-primary" />
          Asset Selection
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>Select Asset *</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by asset code or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-card"
              data-testid="asset-search-input"
            />
          </div>
          
          {searchQuery && filteredAssets.length > 0 && (
            <div 
              className="border border-border rounded-lg max-h-48 overflow-y-auto bg-card"
              data-testid="asset-search-results"
            >
              {filteredAssets.map((asset) => (
                <button
                  key={asset._id}
                  type="button"
                  onClick={() => {
                    onSelect(asset._id);
                    setSearchQuery('');
                  }}
                  className={cn(
                    'w-full text-left px-4 py-3 hover:bg-muted transition-colors border-b border-border last:border-0',
                    selectedAssetId === asset._id && 'bg-primary/10'
                  )}
                  data-testid={`asset-option-${asset._id}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">{asset.assetCode}</span>
                    <Badge variant="outline">{asset.capacity} kVA</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{asset.locationAddress}</p>
                </button>
              ))}
            </div>
          )}
        </div>

        {selectedAsset && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-4 border border-border rounded-lg bg-muted/30"
            data-testid="selected-asset-card"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-lg text-foreground">{selectedAsset.assetCode}</span>
                  <Badge variant="outline">{selectedAsset.capacity} kVA</Badge>
                  <Badge variant="outline" className="capitalize">{selectedAsset.status}</Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{selectedAsset.name}</p>
              </div>
              <div className={cn(
                'px-3 py-1 rounded-full text-sm font-medium',
                selectedAsset.healthScore >= 80 
                  ? 'bg-emerald-500/10 text-emerald-600' 
                  : selectedAsset.healthScore >= 50 
                    ? 'bg-amber-500/10 text-amber-600'
                    : 'bg-red-500/10 text-red-600'
              )}>
                Health: {selectedAsset.healthScore}%
              </div>
            </div>
            <div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              {selectedAsset.locationAddress}
            </div>
            <div className="mt-3 text-sm text-muted-foreground">
              Last Service: {dayjs(selectedAsset.lastServiceDate).format('MMM D, YYYY')}
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}