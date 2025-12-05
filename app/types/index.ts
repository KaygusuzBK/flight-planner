export interface Airport {
  icao: string;
  iata: string;
  name: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface Waypoint {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  type: 'airport' | 'waypoint';
}

export interface FlightPlan {
  departure: Airport | null;
  arrival: Airport | null;
  waypoints: Waypoint[];
  totalDistance: number; // nautical miles
  estimatedTime: number; // minutes
  estimatedFuel: number; // gallons
  averageSpeed: number; // knots
}

export interface RouteSegment {
  from: { lat: number; lon: number; name: string };
  to: { lat: number; lon: number; name: string };
  distance: number;
  bearing: number;
}

