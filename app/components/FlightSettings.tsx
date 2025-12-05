'use client';

import { Settings } from 'lucide-react';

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
    <div className="p-4 bg-gray-50 rounded-lg dark:bg-gray-800">
      <div className="flex items-center gap-2 mb-4">
        <Settings className="h-5 w-5 text-gray-600 dark:text-gray-400" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Uçuş Ayarları
        </h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            Ortalama Hız (knots)
          </label>
          <input
            type="number"
            value={averageSpeed}
            onChange={(e) => onSpeedChange(parseInt(e.target.value) || 450)}
            min="100"
            max="600"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Tipik ticari uçak: 450-500 knots
          </p>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            Yakıt Tüketimi (galon/saat)
          </label>
          <input
            type="number"
            value={fuelBurnRate}
            onChange={(e) => onFuelBurnChange(parseInt(e.target.value) || 25)}
            min="10"
            max="100"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Uçak tipine göre değişir
          </p>
        </div>
      </div>
    </div>
  );
}

