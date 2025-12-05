import { useState, useRef, useEffect } from 'react';
import { Airport } from '@/app/types';
import { searchAirports, getAirportsByCity } from '@/app/lib/airports';
import { formatAirportDisplay } from '@/app/lib/utils/formatting';

interface UseAirportSearchProps {
  value: Airport | null;
  onChange: (airport: Airport | null) => void;
  autoSelectDelay?: number;
}

export function useAirportSearch({ value, onChange, autoSelectDelay = 500 }: UseAirportSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Airport[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.length >= 2) {
      const searchResults = searchAirports(query);
      setResults(searchResults);
      setIsOpen(true);
      
      const cityAirports = getAirportsByCity(query);
      const exactCityMatch = cityAirports.find(
        airport => airport.city.toLowerCase() === query.toLowerCase().trim()
      );
      
      if (exactCityMatch && cityAirports.length === 1 && !value && query.length > 2) {
        const timeoutId = setTimeout(() => {
          onChange(exactCityMatch);
          setQuery(formatAirportDisplay(exactCityMatch));
          setIsOpen(false);
        }, autoSelectDelay);
        
        return () => clearTimeout(timeoutId);
      }
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query, value, onChange, autoSelectDelay]);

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
    setQuery(formatAirportDisplay(airport));
    setIsOpen(false);
  };

  const handleClear = () => {
    onChange(null);
    setQuery('');
    setIsOpen(false);
  };

  const displayValue = query || (value ? formatAirportDisplay(value) : '');

  return {
    query,
    setQuery,
    results,
    isOpen,
    setIsOpen,
    searchRef,
    displayValue,
    handleSelect,
    handleClear,
  };
}

