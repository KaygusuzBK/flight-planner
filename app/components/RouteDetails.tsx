'use client';

import { RouteSegment } from '../types';
import { bearingToDirection } from '../lib/calculations';
import { Navigation, Clock, Fuel, Route } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { formatTime } from '@/app/lib/utils/formatting';

interface RouteDetailsProps {
  segments: RouteSegment[];
  totalDistance: number;
  estimatedTime: number;
  estimatedFuel: number;
  averageSpeed: number;
}

export default function RouteDetails({
  segments,
  totalDistance,
  estimatedTime,
  estimatedFuel,
  averageSpeed,
}: RouteDetailsProps) {
  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="grid grid-cols-2 gap-2">
        <Card className="border-blue-200 dark:border-blue-900">
          <CardContent className="p-2.5">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Route className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-medium text-muted-foreground">Mesafe</span>
            </div>
            <div className="text-lg sm:text-xl font-bold text-blue-900 dark:text-blue-100">
              {totalDistance.toFixed(1)}
            </div>
            <div className="text-[10px] text-muted-foreground">NM</div>
          </CardContent>
        </Card>

        <Card className="border-green-200 dark:border-green-900">
          <CardContent className="p-2.5">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Clock className="h-3.5 w-3.5 text-green-600 dark:text-green-400" />
              <span className="text-xs font-medium text-muted-foreground">Süre</span>
            </div>
            <div className="text-lg sm:text-xl font-bold text-green-900 dark:text-green-100">
              {formatTime(estimatedTime)}
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200 dark:border-orange-900">
          <CardContent className="p-2.5">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Fuel className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
              <span className="text-xs font-medium text-muted-foreground">Yakıt</span>
            </div>
            <div className="text-lg sm:text-xl font-bold text-orange-900 dark:text-orange-100">
              {estimatedFuel.toFixed(1)}
            </div>
            <div className="text-[10px] text-muted-foreground">galon</div>
          </CardContent>
        </Card>

        <Card className="border-purple-200 dark:border-purple-900">
          <CardContent className="p-2.5">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Navigation className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
              <span className="text-xs font-medium text-muted-foreground">Hız</span>
            </div>
            <div className="text-lg sm:text-xl font-bold text-purple-900 dark:text-purple-100">
              {averageSpeed}
            </div>
            <div className="text-[10px] text-muted-foreground">knots</div>
          </CardContent>
        </Card>
      </div>

      {segments.length > 0 && (
        <div className="space-y-2">
          <CardHeader className="px-0 pt-0 pb-1.5">
            <CardTitle className="text-sm sm:text-base">Rota Segmentleri</CardTitle>
          </CardHeader>
          <ScrollArea className="h-[180px] sm:h-[240px] md:h-auto md:max-h-[320px]">
            <div className="space-y-1.5 pr-3">
              {segments.map((segment, index) => (
                <Card key={index} className="border">
                  <CardContent className="p-2.5 sm:p-3">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 sm:gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-1">
                          <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                            #{index + 1}
                          </Badge>
                        </div>
                        <div className="text-xs sm:text-sm flex flex-wrap items-center gap-1">
                          <span className="font-medium truncate">{segment.from.name}</span>
                          <span className="text-muted-foreground">→</span>
                          <span className="font-medium truncate">{segment.to.name}</span>
                        </div>
                      </div>
                      <div className="flex flex-col sm:items-end gap-0.5">
                        <div className="text-xs sm:text-sm font-semibold">
                          {segment.distance.toFixed(1)} NM
                        </div>
                        <div className="text-[10px] text-muted-foreground">
                          {bearingToDirection(segment.bearing)} ({segment.bearing.toFixed(0)}°)
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </div>
      )}
    </div>
  );
}

