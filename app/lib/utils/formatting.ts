/**
 * Formatting utility functions
 */

export function formatTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}s ${mins}dk`;
}

export function formatCoordinates(lat: number, lon: number, precision: number = 4): string {
  return `${lat.toFixed(precision)}°, ${lon.toFixed(precision)}°`;
}

export function formatAirportDisplay(airport: { iata: string; name: string }): string {
  return `${airport.iata} - ${airport.name}`;
}

