'use client';

import { Waypoint } from '../types';
import { Plus, X, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useWaypointForm } from '@/app/hooks/useWaypointForm';
import { formatCoordinates } from '@/app/lib/utils/formatting';
import { EmptyState } from './shared/EmptyState';

interface WaypointManagerProps {
  waypoints: Waypoint[];
  onAdd: (waypoint: Omit<Waypoint, 'id'>) => void;
  onRemove: (id: string) => void;
}

export default function WaypointManager({
  waypoints,
  onAdd,
  onRemove,
}: WaypointManagerProps) {
  const {
    name,
    setName,
    latitude,
    setLatitude,
    longitude,
    setLongitude,
    handleAdd,
  } = useWaypointForm({ onAdd });

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1.5">
        <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary" />
        <Label className="text-sm sm:text-base font-semibold">Waypoint'ler</Label>
      </div>

      <Card>
        <CardContent className="p-2.5 sm:p-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            <div className="sm:col-span-2 lg:col-span-1">
              <Label htmlFor="waypoint-name" className="sr-only">Waypoint adı</Label>
              <Input
                id="waypoint-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Waypoint adı"
                className="h-8 text-sm"
              />
            </div>
            <div>
              <Label htmlFor="waypoint-lat" className="sr-only">Enlem</Label>
              <Input
                id="waypoint-lat"
                type="number"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
                placeholder="Enlem"
                step="0.0001"
                min="-90"
                max="90"
                className="h-8 text-sm"
              />
            </div>
            <div>
              <Label htmlFor="waypoint-lon" className="sr-only">Boylam</Label>
              <Input
                id="waypoint-lon"
                type="number"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
                placeholder="Boylam"
                step="0.0001"
                min="-180"
                max="180"
                className="h-8 text-sm"
              />
            </div>
            <Button onClick={handleAdd} className="h-8 text-sm" type="button">
              <Plus className="h-3.5 w-3.5 mr-1.5" />
              Ekle
            </Button>
          </div>
        </CardContent>
      </Card>

      {waypoints.length > 0 ? (
        <ScrollArea className="h-[180px] sm:h-[220px] md:h-auto md:max-h-[280px]">
          <div className="space-y-1.5 pr-3">
            {waypoints.map((waypoint, index) => (
              <Card key={waypoint.id} className="border">
                <CardContent className="p-2.5 sm:p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <Badge variant="secondary" className="shrink-0 text-xs px-1.5 py-0">
                        #{index + 1}
                      </Badge>
                      <div className="min-w-0 flex-1">
                        <div className="font-medium truncate text-xs sm:text-sm">{waypoint.name}</div>
                        <div className="text-[10px] sm:text-xs text-muted-foreground">
                          {formatCoordinates(waypoint.latitude, waypoint.longitude)}
                        </div>
                      </div>
                    </div>
                    <Button
                      onClick={() => onRemove(waypoint.id)}
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-destructive hover:text-destructive shrink-0"
                      type="button"
                    >
                      <X className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      ) : (
        <Card className="border-dashed">
          <CardContent className="p-4">
            <EmptyState
              description="Henüz waypoint eklenmedi. İsteğe bağlı olarak rota üzerinde waypoint ekleyebilirsiniz."
              className="py-4"
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
}

