/**
 * Validation utility functions
 */

export function isValidLatitude(lat: number): boolean {
  return !isNaN(lat) && lat >= -90 && lat <= 90;
}

export function isValidLongitude(lon: number): boolean {
  return !isNaN(lon) && lon >= -180 && lon <= 180;
}

export function isValidWaypoint(name: string, lat: number, lon: number): boolean {
  return !!name && isValidLatitude(lat) && isValidLongitude(lon);
}

