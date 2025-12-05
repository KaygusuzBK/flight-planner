import { Airport, Waypoint, RouteSegment } from '../types';

// Haversine formülü ile mesafe hesaplama (deniz mili cinsinden)
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 3440; // Dünya yarıçapı (deniz mili)
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

// İki nokta arası bearing (yön açısı) hesaplama
export function calculateBearing(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const dLon = toRadians(lon2 - lon1);
  const lat1Rad = toRadians(lat1);
  const lat2Rad = toRadians(lat2);
  
  const y = Math.sin(dLon) * Math.cos(lat2Rad);
  const x =
    Math.cos(lat1Rad) * Math.sin(lat2Rad) -
    Math.sin(lat1Rad) * Math.cos(lat2Rad) * Math.cos(dLon);
  
  let bearing = Math.atan2(y, x);
  bearing = toDegrees(bearing);
  bearing = (bearing + 360) % 360;
  
  return bearing;
}

function toDegrees(radians: number): number {
  return radians * (180 / Math.PI);
}

// Rota segmentlerini hesapla
export function calculateRoute(
  departure: Airport,
  arrival: Airport,
  waypoints: Waypoint[]
): RouteSegment[] {
  const segments: RouteSegment[] = [];
  let currentPoint = { lat: departure.latitude, lon: departure.longitude, name: departure.name };
  
  // Waypoint'ler varsa onları ekle
  for (const waypoint of waypoints) {
    const distance = calculateDistance(
      currentPoint.lat,
      currentPoint.lon,
      waypoint.latitude,
      waypoint.longitude
    );
    const bearing = calculateBearing(
      currentPoint.lat,
      currentPoint.lon,
      waypoint.latitude,
      waypoint.longitude
    );
    
    segments.push({
      from: currentPoint,
      to: { lat: waypoint.latitude, lon: waypoint.longitude, name: waypoint.name },
      distance,
      bearing,
    });
    
    currentPoint = { lat: waypoint.latitude, lon: waypoint.longitude, name: waypoint.name };
  }
  
  // Varış noktasına son segment
  const distance = calculateDistance(
    currentPoint.lat,
    currentPoint.lon,
    arrival.latitude,
    arrival.longitude
  );
  const bearing = calculateBearing(
    currentPoint.lat,
    currentPoint.lon,
    arrival.latitude,
    arrival.longitude
  );
  
  segments.push({
    from: currentPoint,
    to: { lat: arrival.latitude, lon: arrival.longitude, name: arrival.name },
    distance,
    bearing,
  });
  
  return segments;
}

// Toplam mesafe hesaplama
export function calculateTotalDistance(segments: RouteSegment[]): number {
  return segments.reduce((total, segment) => total + segment.distance, 0);
}

// Tahmini uçuş süresi (dakika)
export function calculateEstimatedTime(
  distance: number,
  averageSpeed: number = 450 // varsayılan hız (knots)
): number {
  return Math.round((distance / averageSpeed) * 60);
}

// Tahmini yakıt tüketimi (galon)
export function calculateEstimatedFuel(
  distance: number,
  time: number,
  fuelBurnRate: number = 25 // galon/saat
): number {
  return Math.round((time / 60) * fuelBurnRate);
}

// Bearing'i yön ismine çevir
export function bearingToDirection(bearing: number): string {
  const directions = [
    'N', 'NNE', 'NE', 'ENE',
    'E', 'ESE', 'SE', 'SSE',
    'S', 'SSW', 'SW', 'WSW',
    'W', 'WNW', 'NW', 'NNW'
  ];
  const index = Math.round(bearing / 22.5) % 16;
  return directions[index];
}

