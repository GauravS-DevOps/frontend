import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { FileText, Upload } from 'lucide-react';

interface InstructionsSectionProps {
  adminInstructions: string;
  onChange: (value: string) => void;
}

export function InstructionsSection({ adminInstructions, onChange }: InstructionsSectionProps) {
  return (
    <Card className="bg-card border-border" data-testid="instructions-section">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <FileText className="h-5 w-5 text-primary" />
          Instructions & Attachments
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="adminInstructions">Admin Instructions</Label>
          <Textarea
            id="adminInstructions"
            placeholder="Enter instructions for the field engineer..."
            value={adminInstructions}
            onChange={(e) => onChange(e.target.value)}
            className="min-h-[120px] bg-card"
            data-testid="admin-instructions-input"
          />
        </div>

        <div className="space-y-2">
          <Label>Attachments</Label>
          <div 
            className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer bg-muted/20"
            data-testid="attachments-dropzone"
          >
            <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">
              Drag and drop files here, or click to select
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              PDF, Images (max 10MB)
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}