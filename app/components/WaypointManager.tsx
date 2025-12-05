'use client';

import { useState } from 'react';
import { Waypoint } from '../types';
import { Plus, X, MapPin } from 'lucide-react';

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
  const [name, setName] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');

  const handleAdd = () => {
    const lat = parseFloat(latitude);
    const lon = parseFloat(longitude);

    if (name && !isNaN(lat) && !isNaN(lon) && lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180) {
      onAdd({
        name,
        latitude: lat,
        longitude: lon,
        type: 'waypoint',
      });
      setName('');
      setLatitude('');
      setLongitude('');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <MapPin className="h-5 w-5 text-blue-500" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Waypoint'ler
        </h3>
      </div>

      {/* Waypoint ekleme formu */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 p-4 bg-gray-50 rounded-lg dark:bg-gray-800">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Waypoint adı"
          className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
        <input
          type="number"
          value={latitude}
          onChange={(e) => setLatitude(e.target.value)}
          placeholder="Enlem (lat)"
          step="0.0001"
          min="-90"
          max="90"
          className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
        <input
          type="number"
          value={longitude}
          onChange={(e) => setLongitude(e.target.value)}
          placeholder="Boylam (lon)"
          step="0.0001"
          min="-180"
          max="180"
          className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Ekle
        </button>
      </div>

      {/* Waypoint listesi */}
      {waypoints.length > 0 && (
        <div className="space-y-2">
          {waypoints.map((waypoint, index) => (
            <div
              key={waypoint.id}
              className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg dark:bg-gray-800 dark:border-gray-700"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  #{index + 1}
                </span>
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {waypoint.name}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {waypoint.latitude.toFixed(4)}°, {waypoint.longitude.toFixed(4)}°
                  </div>
                </div>
              </div>
              <button
                onClick={() => onRemove(waypoint.id)}
                className="p-1 text-red-500 hover:text-red-700 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {waypoints.length === 0 && (
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
          Henüz waypoint eklenmedi. İsteğe bağlı olarak rota üzerinde waypoint ekleyebilirsiniz.
        </p>
      )}
    </div>
  );
}

