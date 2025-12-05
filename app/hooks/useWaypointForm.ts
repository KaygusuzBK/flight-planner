import { useState } from 'react';
import { Waypoint } from '@/app/types';
import { isValidWaypoint } from '@/app/lib/utils/validation';
import { createWaypoint } from '@/app/lib/utils/waypoint';

interface UseWaypointFormProps {
  onAdd: (waypoint: Omit<Waypoint, 'id'>) => void;
}

export function useWaypointForm({ onAdd }: UseWaypointFormProps) {
  const [name, setName] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');

  const handleAdd = () => {
    const lat = parseFloat(latitude);
    const lon = parseFloat(longitude);

    if (isValidWaypoint(name, lat, lon)) {
      onAdd(createWaypoint({
        name,
        latitude: lat,
        longitude: lon,
        type: 'waypoint',
      }));
      setName('');
      setLatitude('');
      setLongitude('');
    }
  };

  const reset = () => {
    setName('');
    setLatitude('');
    setLongitude('');
  };

  return {
    name,
    setName,
    latitude,
    setLatitude,
    longitude,
    setLongitude,
    handleAdd,
    reset,
  };
}

