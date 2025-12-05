'use client';

import { Airport } from '../types';
import { Search, X, MapPin, Map } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAirportSearch } from '@/app/hooks/useAirportSearch';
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
  const {
    query,
    setQuery,
    results,
    isOpen,
    setIsOpen,
    searchRef,
    displayValue,
    handleSelect,
    handleClear,
  } = useAirportSearch({ value, onChange });

  return (
    <div className="relative w-full space-y-1.5" ref={searchRef}>
      <div className="flex items-center justify-between">
        <Label htmlFor={`airport-search-${label}`} className="text-xs sm:text-sm font-medium">
          {label}
        </Label>
        {onMapClick && (
          <Button
            onClick={onMapClick}
            variant="ghost"
            size="sm"
            className="h-7 px-2 text-xs"
            type="button"
          >
            <Map className="h-3 w-3 mr-1" />
            <span className="hidden sm:inline">{mapButtonLabel || 'Haritadan Seç'}</span>
            <span className="sm:hidden">Harita</span>
          </Button>
        )}
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none z-10">
          <Search className="h-3.5 w-3.5 text-muted-foreground" />
        </div>
        <Input
          id={`airport-search-${label}`}
          type="text"
          value={displayValue}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (query.length >= 2 || !value) {
              setIsOpen(true);
            }
          }}
          placeholder={placeholder}
          className={cn("h-9 pl-8 pr-8 text-sm", value && "pr-8")}
        />
        {value && (
          <button
            onClick={handleClear}
            className="absolute inset-y-0 right-0 pr-2.5 flex items-center z-10 hover:opacity-70 transition-opacity"
            type="button"
          >
            <X className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
        )}
      </div>
      
      {isOpen && results.length > 0 && (
        <div className="absolute z-50 w-full mt-1 bg-popover border rounded-md shadow-md max-h-[200px] sm:max-h-[240px] overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-1">
              {results.map((airport) => (
                <button
                  key={airport.icao}
                  onClick={() => handleSelect(airport)}
                  className="w-full px-2.5 py-2 text-left hover:bg-accent flex items-start gap-2 transition-colors rounded-sm text-xs sm:text-sm"
                  type="button"
                >
                  <MapPin className="h-3.5 w-3.5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-semibold text-xs sm:text-sm">{airport.iata}</span>
                      <span className="text-[10px] sm:text-xs text-muted-foreground">{airport.icao}</span>
                    </div>
                    <div className="text-xs sm:text-sm truncate mt-0.5">{airport.name}</div>
                    <div className="text-[10px] sm:text-xs text-muted-foreground mt-0.5">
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

