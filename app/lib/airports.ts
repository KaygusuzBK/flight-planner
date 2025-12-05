import { Airport } from '../types';

// Popüler havalimanları veritabanı (gerçek veriler)
export const airports: Airport[] = [
  { icao: 'LTBA', iata: 'IST', name: 'Istanbul Airport', city: 'Istanbul', country: 'Turkey', latitude: 41.2753, longitude: 28.7519 },
  { icao: 'LTAI', iata: 'AYT', name: 'Antalya Airport', city: 'Antalya', country: 'Turkey', latitude: 36.8987, longitude: 30.8005 },
  { icao: 'LTBJ', iata: 'ADB', name: 'Adnan Menderes Airport', city: 'Izmir', country: 'Turkey', latitude: 38.2924, longitude: 27.1569 },
  { icao: 'EGLL', iata: 'LHR', name: 'London Heathrow', city: 'London', country: 'United Kingdom', latitude: 51.4700, longitude: -0.4543 },
  { icao: 'EGKK', iata: 'LGW', name: 'London Gatwick', city: 'London', country: 'United Kingdom', latitude: 51.1537, longitude: -0.1821 },
  { icao: 'LFPG', iata: 'CDG', name: 'Charles de Gaulle', city: 'Paris', country: 'France', latitude: 49.0097, longitude: 2.5479 },
  { icao: 'EDDF', iata: 'FRA', name: 'Frankfurt Airport', city: 'Frankfurt', country: 'Germany', latitude: 50.0379, longitude: 8.5622 },
  { icao: 'EHAM', iata: 'AMS', name: 'Amsterdam Schiphol', city: 'Amsterdam', country: 'Netherlands', latitude: 52.3105, longitude: 4.7683 },
  { icao: 'LEMD', iata: 'MAD', name: 'Madrid Barajas', city: 'Madrid', country: 'Spain', latitude: 40.4839, longitude: -3.5680 },
  { icao: 'LIRF', iata: 'FCO', name: 'Leonardo da Vinci', city: 'Rome', country: 'Italy', latitude: 41.8003, longitude: 12.2389 },
  { icao: 'KJFK', iata: 'JFK', name: 'John F. Kennedy International', city: 'New York', country: 'USA', latitude: 40.6413, longitude: -73.7781 },
  { icao: 'KLAX', iata: 'LAX', name: 'Los Angeles International', city: 'Los Angeles', country: 'USA', latitude: 33.9425, longitude: -118.4081 },
  { icao: 'KORD', iata: 'ORD', name: 'O\'Hare International', city: 'Chicago', country: 'USA', latitude: 41.9742, longitude: -87.9073 },
  { icao: 'KDFW', iata: 'DFW', name: 'Dallas/Fort Worth International', city: 'Dallas', country: 'USA', latitude: 32.8998, longitude: -97.0403 },
  { icao: 'KATL', iata: 'ATL', name: 'Hartsfield-Jackson Atlanta International', city: 'Atlanta', country: 'USA', latitude: 33.6407, longitude: -84.4277 },
  { icao: 'OMDB', iata: 'DXB', name: 'Dubai International', city: 'Dubai', country: 'UAE', latitude: 25.2532, longitude: 55.3657 },
  { icao: 'ZBAA', iata: 'PEK', name: 'Beijing Capital International', city: 'Beijing', country: 'China', latitude: 40.0801, longitude: 116.5844 },
  { icao: 'RJTT', iata: 'HND', name: 'Tokyo Haneda', city: 'Tokyo', country: 'Japan', latitude: 35.5494, longitude: 139.7798 },
  { icao: 'YSSY', iata: 'SYD', name: 'Sydney Kingsford Smith', city: 'Sydney', country: 'Australia', latitude: -33.9399, longitude: 151.1753 },
  { icao: 'LTAC', iata: 'ESB', name: 'Esenboğa Airport', city: 'Ankara', country: 'Turkey', latitude: 40.1281, longitude: 32.9951 },
  { icao: 'LTFE', iata: 'DLM', name: 'Dalaman Airport', city: 'Dalaman', country: 'Turkey', latitude: 36.7131, longitude: 28.7925 },
  { icao: 'LTBS', iata: 'BJV', name: 'Milas-Bodrum Airport', city: 'Bodrum', country: 'Turkey', latitude: 37.2506, longitude: 27.6643 },
  { icao: 'LTCG', iata: 'TZX', name: 'Trabzon Airport', city: 'Trabzon', country: 'Turkey', latitude: 41.0042, longitude: 39.7897 },
  { icao: 'LTFJ', iata: 'SAW', name: 'Sabiha Gökçen Airport', city: 'Istanbul', country: 'Turkey', latitude: 40.8986, longitude: 29.3092 },
  { icao: 'KSEA', iata: 'SEA', name: 'Seattle-Tacoma International', city: 'Seattle', country: 'USA', latitude: 47.4502, longitude: -122.3088 },
  { icao: 'KSFO', iata: 'SFO', name: 'San Francisco International', city: 'San Francisco', country: 'USA', latitude: 37.6213, longitude: -122.3790 },
  { icao: 'KMIA', iata: 'MIA', name: 'Miami International', city: 'Miami', country: 'USA', latitude: 25.7933, longitude: -80.2906 },
  { icao: 'CYYZ', iata: 'YYZ', name: 'Toronto Pearson International', city: 'Toronto', country: 'Canada', latitude: 43.6772, longitude: -79.6306 },
  { icao: 'EGSS', iata: 'STN', name: 'London Stansted', city: 'London', country: 'United Kingdom', latitude: 51.8860, longitude: 0.2389 },
];

export function searchAirports(query: string): Airport[] {
  if (!query || query.length < 2) return [];
  
  const lowerQuery = query.toLowerCase().trim();
  
  // Şehir ismi ile arama - öncelik ver
  const cityMatches = airports.filter(airport => 
    airport.city.toLowerCase() === lowerQuery ||
    airport.city.toLowerCase().startsWith(lowerQuery)
  );
  
  // Diğer aramalar
  const otherMatches = airports.filter(airport => 
    airport.icao.toLowerCase().includes(lowerQuery) ||
    airport.iata.toLowerCase().includes(lowerQuery) ||
    airport.name.toLowerCase().includes(lowerQuery) ||
    airport.country.toLowerCase().includes(lowerQuery)
  );
  
  // Şehir eşleşmelerini önce göster, sonra diğerlerini
  const allMatches = [...cityMatches, ...otherMatches];
  
  // Duplikasyonları kaldır
  const uniqueMatches = Array.from(
    new Map(allMatches.map(airport => [airport.icao, airport])).values()
  );
  
  return uniqueMatches.slice(0, 10);
}

// Şehir ismine göre havaalanı bul (otomatik doldurma için)
export function getAirportsByCity(cityName: string): Airport[] {
  const lowerCity = cityName.toLowerCase().trim();
  return airports.filter(airport => 
    airport.city.toLowerCase() === lowerCity ||
    airport.city.toLowerCase().startsWith(lowerCity)
  );
}

export function getAirportByCode(code: string): Airport | undefined {
  const upperCode = code.toUpperCase();
  return airports.find(airport => 
    airport.icao === upperCode || airport.iata === upperCode
  );
}

