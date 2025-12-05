'use client';

import { Settings } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface FlightSettingsProps {
  averageSpeed: number;
  fuelBurnRate: number;
  onSpeedChange: (speed: number) => void;
  onFuelBurnChange: (rate: number) => void;
}

export default function FlightSettings({
  averageSpeed,
  fuelBurnRate,
  onSpeedChange,
  onFuelBurnChange,
}: FlightSettingsProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-1.5">
          <Settings className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
          <CardTitle className="text-base sm:text-lg">Uçuş Ayarları</CardTitle>
        </div>
        <CardDescription className="hidden sm:block text-xs">
          Uçuş parametrelerinizi ayarlayın
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="average-speed" className="text-xs sm:text-sm font-medium">
              Ortalama Hız (knots)
            </Label>
            <Input
              id="average-speed"
              type="number"
              value={averageSpeed}
              onChange={(e) => onSpeedChange(parseInt(e.target.value) || 450)}
              min="100"
              max="600"
              className="h-8 text-sm"
            />
            <p className="text-[10px] sm:text-xs text-muted-foreground">
              Tipik ticari uçak: 450-500 knots
            </p>
          </div>
          
          <div className="space-y-1.5">
            <Label htmlFor="fuel-burn-rate" className="text-xs sm:text-sm font-medium">
              Yakıt Tüketimi (galon/saat)
            </Label>
            <Input
              id="fuel-burn-rate"
              type="number"
              value={fuelBurnRate}
              onChange={(e) => onFuelBurnChange(parseInt(e.target.value) || 25)}
              min="10"
              max="100"
              className="h-8 text-sm"
            />
            <p className="text-[10px] sm:text-xs text-muted-foreground">
              Uçak tipine göre değişir
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

