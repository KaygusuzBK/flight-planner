import { useMemo } from 'react';
import { Airport, Waypoint } from '@/app/types';
import {
  calculateRoute,
  calculateTotalDistance,
  calculateEstimatedTime,
  calculateEstimatedFuel,
} from '@/app/lib/calculations';

interface UseFlightPlanProps {
  departure: Airport | null;
  arrival: Airport | null;
  waypoints: Waypoint[];
  averageSpeed: number;
  fuelBurnRate: number;
}

export function useFlightPlan({
  departure,
  arrival,
  waypoints,
  averageSpeed,
  fuelBurnRate,
}: UseFlightPlanProps) {
  const routeData = useMemo(() => {
    if (!departure || !arrival) {
      return {
        segments: [],
        totalDistance: 0,
        estimatedTime: 0,
        estimatedFuel: 0,
      };
    }

    const segments = calculateRoute(departure, arrival, waypoints);
    const totalDistance = calculateTotalDistance(segments);
    const estimatedTime = calculateEstimatedTime(totalDistance, averageSpeed);
    const estimatedFuel = calculateEstimatedFuel(totalDistance, estimatedTime, fuelBurnRate);

    return {
      segments,
      totalDistance,
      estimatedTime,
      estimatedFuel,
    };
  }, [departure, arrival, waypoints, averageSpeed, fuelBurnRate]);

  return routeData;
}

