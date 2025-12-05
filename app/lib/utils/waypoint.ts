import { Waypoint } from '@/app/types';

/**
 * Waypoint utility functions
 */

export function createWaypointId(): string {
  return `waypoint-${Date.now()}-${Math.random()}`;
}

export function createWaypoint(data: Omit<Waypoint, 'id'>): Waypoint {
  return {
    ...data,
    id: createWaypointId(),
  };
}

