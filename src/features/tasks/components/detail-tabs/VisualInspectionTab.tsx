import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { VisualInspection } from '../../tasks.skip.types';

interface VisualInspectionTabProps {
  data: VisualInspection;
}

export function VisualInspectionTab({ data }: VisualInspectionTabProps) {
  return (
    <Card data-testid="visual-inspection-tab">
      <CardHeader>
        <CardTitle>Visual Inspection Results</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <span className="text-foreground">Oil Leakage</span>
            <Badge
              className={data.oilLeakage ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}
              data-testid="oil-leakage-badge"
            >
              {data.oilLeakage ? '🔴 Yes' : '🟢 No'}
            </Badge>
          </div>

          {data.rustingDamage ? <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <span className="text-foreground">Rusting/Damage</span>
            <Badge
              className={
                data.rustingDamage === 'none' ? 'bg-green-100 text-green-800' :
                  data.rustingDamage === 'minor' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
              }
              data-testid="rusting-damage-badge"
            >
              {data.rustingDamage === 'none' ? '🟢' : data.rustingDamage === 'minor' ? '🟡' : '🔴'} {data.rustingDamage}
            </Badge>
          </div> : <></>}

          {data.rusting ? <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <span className="text-foreground">Rusting/Damage</span>
            <Badge
              className={
                data.rusting === 'none' ? 'bg-green-100 text-green-800' :
                  data.rusting === 'minor' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
              }
              data-testid="rusting-damage-badge"
            >
              {data.rusting === 'none' ? '🟢' : data.rusting === 'minor' ? '🟡' : '🔴'} {data.rusting}
            </Badge>
          </div> : <></>}

          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <span className="text-foreground">Bushing Condition</span>
            <Badge
              className={data.bushingCondition === 'intact' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}
              data-testid="bushing-condition-badge"
            >
              {data.bushingCondition === 'intact' ? '🟢' : '🔴'} {data.bushingCondition}
            </Badge>
          </div>

          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <span className="text-foreground">Earthing Condition</span>
            <Badge
              className={data.earthingCondition === 'connected' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}
              data-testid="earthing-condition-badge"
            >
              {data.earthingCondition === 'connected' ? '🟢' : '🔴'} {data.earthingCondition}
            </Badge>
          </div>

          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <span className="text-foreground">Silica Gel Color</span>
            <Badge
              className={data.silicaGelColor === 'blue' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
              data-testid="silica-gel-color-badge"
            >
              {data.silicaGelColor === 'blue' ? '🟢' : '🟡'} {data.silicaGelColor}
            </Badge>
          </div>

          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <span className="text-foreground">Body Heat</span>
            <Badge
              className={data.bodyHeat === 'normal' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}
              data-testid="body-heat-badge"
            >
              {data.bodyHeat === 'normal' ? '🟢' : '🔴'} {data.bodyHeat}
            </Badge>
          </div>
        </div>

        {/* Remarks */}
        <div className="bg-muted p-4 rounded-lg">
          <p className="text-sm font-medium text-foreground mb-1">Remarks</p>
          <p className="text-muted-foreground" data-testid="visual-inspection-remarks">
            {data.remarks}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}