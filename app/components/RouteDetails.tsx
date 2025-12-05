'use client';

import { RouteSegment } from '../types';
import { bearingToDirection } from '../lib/calculations';
import { Navigation, Clock, Fuel, Route } from 'lucide-react';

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
  const formatTime = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}s ${mins}dk`;
  };

  return (
    <div className="space-y-6">
      {/* Özet istatistikler */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-blue-50 rounded-lg dark:bg-blue-900/20">
          <div className="flex items-center gap-2 mb-2">
            <Route className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Toplam Mesafe
            </span>
          </div>
          <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">
            {totalDistance.toFixed(1)}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">NM</div>
        </div>

        <div className="p-4 bg-green-50 rounded-lg dark:bg-green-900/20">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-5 w-5 text-green-600 dark:text-green-400" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Tahmini Süre
            </span>
          </div>
          <div className="text-2xl font-bold text-green-900 dark:text-green-100">
            {formatTime(estimatedTime)}
          </div>
        </div>

        <div className="p-4 bg-orange-50 rounded-lg dark:bg-orange-900/20">
          <div className="flex items-center gap-2 mb-2">
            <Fuel className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Tahmini Yakıt
            </span>
          </div>
          <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">
            {estimatedFuel.toFixed(1)}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">galon</div>
        </div>

        <div className="p-4 bg-purple-50 rounded-lg dark:bg-purple-900/20">
          <div className="flex items-center gap-2 mb-2">
            <Navigation className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Ortalama Hız
            </span>
          </div>
          <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">
            {averageSpeed}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">knots</div>
        </div>
      </div>

      {/* Segment detayları */}
      {segments.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Rota Segmentleri
          </h3>
          <div className="space-y-2">
            {segments.map((segment, index) => (
              <div
                key={index}
                className="p-4 bg-white border border-gray-200 rounded-lg dark:bg-gray-800 dark:border-gray-700"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Segment {index + 1}
                      </span>
                    </div>
                    <div className="text-sm text-gray-700 dark:text-gray-300">
                      <span className="font-medium">{segment.from.name}</span>
                      <span className="mx-2">→</span>
                      <span className="font-medium">{segment.to.name}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-gray-900 dark:text-white">
                      {segment.distance.toFixed(1)} NM
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {bearingToDirection(segment.bearing)} ({segment.bearing.toFixed(0)}°)
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

