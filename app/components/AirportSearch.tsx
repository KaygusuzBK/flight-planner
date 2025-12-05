'use client';

import { useState, useRef, useEffect } from 'react';
import { Airport } from '../types';
import { searchAirports, getAirportsByCity } from '../lib/airports';
import { Search, X, MapPin, Map } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface AirportSearchProps {
  label: string;
  value: Airport | null;
  onChange: (airport: Airport | null) => void;
  placeholder?: string;
  onMapClick?: () => void;
  mapButtonLabel?: string;
}

export default function AirportSearch({
  label,
  value,
  onChange,
  placeholder = 'Havaalanı ara (ICAO, IATA, isim, şehir)',
  onMapClick,
  mapButtonLabel,
}: AirportSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Airport[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.length >= 2) {
      const searchResults = searchAirports(query);
      setResults(searchResults);
      setIsOpen(true);
      
      // Şehir ismi tam eşleşmesi varsa otomatik seç (sadece tam eşleşme ve tek sonuç varsa)
      const cityAirports = getAirportsByCity(query);
      const exactCityMatch = cityAirports.find(
        airport => airport.city.toLowerCase() === query.toLowerCase().trim()
      );
      
      if (exactCityMatch && cityAirports.length === 1 && !value && query.length > 2) {
        // Tek bir havaalanı varsa ve tam şehir ismi eşleşiyorsa otomatik seç
        const timeoutId = setTimeout(() => {
          onChange(exactCityMatch);
          setQuery(`${exactCityMatch.iata} - ${exactCityMatch.name}`);
          setIsOpen(false);
        }, 500); // Kullanıcının yazmayı bitirmesi için bekle
        
        return () => clearTimeout(timeoutId);
      }
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query, value, onChange]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (airport: Airport) => {
    onChange(airport);
    setQuery(`${airport.iata} - ${airport.name}`);
    setIsOpen(false);
  };

  const handleClear = () => {
    onChange(null);
    setQuery('');
    setIsOpen(false);
  };

  return (
    <div className="relative w-full space-y-2" ref={searchRef}>
      <div className="flex items-center justify-between">
        <Label htmlFor={`airport-search-${label}`} className="text-sm font-medium">
          {label}
        </Label>
        {onMapClick && (
          <Button
            onClick={onMapClick}
            variant="ghost"
            size="sm"
            className="h-auto py-1 px-2 text-xs"
            type="button"
          >
            <Map className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
            <span className="hidden sm:inline">{mapButtonLabel || 'Haritadan Seç'}</span>
            <span className="sm:hidden">Harita</span>
          </Button>
        )}
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
          <Search className="h-4 w-4 text-muted-foreground" />
        </div>
        <Input
          id={`airport-search-${label}`}
          type="text"
          value={query || (value ? `${value.iata} - ${value.name}` : '')}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (query.length >= 2 || !value) {
              setIsOpen(true);
            }
          }}
          placeholder={placeholder}
          className={cn(
            "pl-9 pr-9",
            value && "pr-9"
          )}
        />
        {value && (
          <button
            onClick={handleClear}
            className="absolute inset-y-0 right-0 pr-3 flex items-center z-10 hover:opacity-70 transition-opacity"
            type="button"
          >
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
        )}
      </div>
      
      {isOpen && results.length > 0 && (
        <div className="absolute z-50 w-full mt-1 bg-popover border rounded-md shadow-md max-h-[240px] sm:max-h-[280px] overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-1">
              {results.map((airport) => (
                <button
                  key={airport.icao}
                  onClick={() => handleSelect(airport)}
                  className="w-full px-3 py-2.5 text-left hover:bg-accent flex items-start gap-3 transition-colors rounded-sm text-sm"
                  type="button"
                >
                  <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold">
                        {airport.iata}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {airport.icao}
                      </span>
                    </div>
                    <div className="text-sm truncate mt-0.5">
                      {airport.name}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {airport.city}, {airport.country}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>
      )}
    </div>
  );
}

