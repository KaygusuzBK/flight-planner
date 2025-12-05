'use client';

import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Airport } from '../types';
import { airports } from '../lib/airports';

// Leaflet CSS'i global olarak yüklendiği için burada tekrar import etmeye gerek yok

// Leaflet marker icon sorununu düzelt
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface AirportMapProps {
  departure: Airport | null;
  arrival: Airport | null;
  waypoints: Array<{ latitude: number; longitude: number; name: string }>;
  onAirportSelect: (airport: Airport) => void;
  selectedType: 'departure' | 'arrival' | null;
}

// Harita merkezini güncelleme bileşeni
function MapUpdater({ 
  departure, 
  arrival 
}: { 
  departure: Airport | null; 
  arrival: Airport | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (departure && arrival) {
      const bounds = L.latLngBounds(
        [departure.latitude, departure.longitude],
        [arrival.latitude, arrival.longitude]
      );
      map.fitBounds(bounds, { padding: [50, 50] });
    } else if (departure) {
      map.setView([departure.latitude, departure.longitude], 10);
    } else if (arrival) {
      map.setView([arrival.latitude, arrival.longitude], 10);
    } else {
      map.setView([39.9334, 32.8597], 3); // Türkiye merkez
    }
  }, [departure, arrival, map]);

  return null;
}

export default function AirportMap({
  departure,
  arrival,
  waypoints,
  onAirportSelect,
  selectedType,
}: AirportMapProps) {
  const mapRef = useRef<L.Map | null>(null);

  // Kalkış için mavi, varış için kırmızı, diğerleri için turuncu marker
  const getMarkerColor = (airport: Airport) => {
    if (departure && airport.icao === departure.icao) return '#3B82F6'; // Mavi
    if (arrival && airport.icao === arrival.icao) return '#EF4444'; // Kırmızı
    return '#F97316'; // Turuncu - daha belirgin
  };

  const createCustomIcon = (airport: Airport, color: string, isSelected: boolean) => {
    const size = isSelected ? 50 : 40;
    const fontSize = isSelected ? '14px' : '12px';
    const borderWidth = isSelected ? '3px' : '2px';
    
    return L.divIcon({
      className: 'custom-airport-marker',
      html: `
        <div style="
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <div style="
            background-color: ${color};
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            border: ${borderWidth} solid white;
            box-shadow: 0 4px 8px rgba(0,0,0,0.4), 0 0 0 ${isSelected ? '4px' : '0px'} rgba(0,0,0,0.1);
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            color: white;
            font-size: ${fontSize};
            text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
            cursor: pointer;
            transition: all 0.2s;
          ">${airport.iata}</div>
        </div>
      `,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
    });
  };

  return (
    <div className="w-full h-full rounded-lg overflow-hidden border border-gray-300 dark:border-gray-600 relative">
      {/* Legend */}
      <div className="absolute top-4 left-4 z-[1000] bg-white dark:bg-gray-800 rounded-lg shadow-lg p-3 text-xs">
        <div className="font-semibold mb-2 text-gray-900 dark:text-white">Gösterge:</div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-white"></div>
            <span className="text-gray-700 dark:text-gray-300">Kalkış</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-white"></div>
            <span className="text-gray-700 dark:text-gray-300">Varış</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-orange-500 border-2 border-white"></div>
            <span className="text-gray-700 dark:text-gray-300">Havaalanları</span>
          </div>
        </div>
        {selectedType && (
          <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
            <div className="text-blue-600 dark:text-blue-400 font-medium">
              {selectedType === 'departure' ? 'Kalkış' : 'Varış'} seçimi aktif
            </div>
            <div className="text-gray-500 dark:text-gray-400 text-[10px] mt-1">
              Marker'a tıklayarak seçin
            </div>
          </div>
        )}
      </div>

      <MapContainer
        center={[39.9334, 32.8597]}
        zoom={3}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapUpdater departure={departure} arrival={arrival} />

        {/* Tüm havaalanları göster */}
        {airports.map((airport) => {
          const color = getMarkerColor(airport);
          const isSelected: boolean = 
            (departure !== null && airport.icao === departure.icao) ||
            (arrival !== null && airport.icao === arrival.icao);
          
          return (
            <Marker
              key={airport.icao}
              position={[airport.latitude, airport.longitude]}
              icon={createCustomIcon(airport, color, isSelected)}
              eventHandlers={{
                click: () => {
                  if (selectedType) {
                    onAirportSelect(airport);
                  }
                },
                mouseover: (e) => {
                  const marker = e.target;
                  marker.setZIndexOffset(1000);
                },
                mouseout: (e) => {
                  const marker = e.target;
                  marker.setZIndexOffset(0);
                },
              }}
            >
              <Popup closeButton={true} autoClose={true} closeOnClick={true}>
                <div className="p-3 min-w-[200px]">
                  <div className="font-bold text-base mb-1 text-gray-900 dark:text-white">
                    {airport.iata} - {airport.icao}
                  </div>
                  <div className="text-sm text-gray-700 dark:text-gray-300 mb-1">
                    {airport.name}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                    {airport.city}, {airport.country}
                  </div>
                  {selectedType ? (
                    <button
                      onClick={() => {
                        onAirportSelect(airport);
                      }}
                      className="w-full px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-md cursor-pointer"
                    >
                      {selectedType === 'departure' ? '✓ Kalkış Olarak Seç' : '✓ Varış Olarak Seç'}
                    </button>
                  ) : (
                    <div className="text-xs text-gray-400 italic text-center">
                      Marker'a tıklayarak seçin
                    </div>
                  )}
                </div>
              </Popup>
            </Marker>
          );
        })}

        {/* Waypoint'ler */}
        {waypoints.map((waypoint, index) => (
          <Marker
            key={`waypoint-${index}`}
            position={[waypoint.latitude, waypoint.longitude]}
            icon={L.divIcon({
              className: 'custom-marker',
              html: `<div style="
                background-color: orange;
                width: 15px;
                height: 15px;
                border-radius: 50%;
                border: 2px solid white;
                box-shadow: 0 2px 4px rgba(0,0,0,0.3);
              "></div>`,
              iconSize: [15, 15],
              iconAnchor: [7.5, 7.5],
            })}
          >
            <Popup>
              <div className="text-sm font-medium">{waypoint.name}</div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
