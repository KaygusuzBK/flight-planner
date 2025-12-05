'use client';

import { useState } from 'react';
import { Airport, Waypoint } from './types';
import AirportSearch from './components/AirportSearch';
import WaypointManager from './components/WaypointManager';
import RouteDetails from './components/RouteDetails';
import FlightSettings from './components/FlightSettings';
import { EmptyState } from './components/shared/EmptyState';
import dynamic from 'next/dynamic';
import { Plane, Map, Menu } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useFlightPlan } from './hooks/useFlightPlan';
import { createWaypoint } from './lib/utils/waypoint';

// Leaflet SSR sorununu önlemek için dynamic import
const AirportMap = dynamic(() => import('./components/AirportMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-muted rounded-lg">
      <p className="text-muted-foreground text-sm">Harita yükleniyor...</p>
    </div>
  ),
});

export default function Home() {
  const [departure, setDeparture] = useState<Airport | null>(null);
  const [arrival, setArrival] = useState<Airport | null>(null);
  const [waypoints, setWaypoints] = useState<Waypoint[]>([]);
  const [averageSpeed, setAverageSpeed] = useState(450);
  const [fuelBurnRate, setFuelBurnRate] = useState(25);
  const [showMap, setShowMap] = useState(false);
  const [mapSelectionType, setMapSelectionType] = useState<'departure' | 'arrival' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const routeData = useFlightPlan({
    departure,
    arrival,
    waypoints,
    averageSpeed,
    fuelBurnRate,
  });

  const handleAddWaypoint = (waypointData: Omit<Waypoint, 'id'>) => {
    setWaypoints([...waypoints, createWaypoint(waypointData)]);
  };

  const handleRemoveWaypoint = (id: string) => {
    setWaypoints(waypoints.filter((w) => w.id !== id));
  };

  const handleOpenMap = (type: 'departure' | 'arrival') => {
    setMapSelectionType(type);
    setShowMap(true);
  };

  const handleMapAirportSelect = (airport: Airport) => {
    if (mapSelectionType === 'departure') {
      setDeparture(airport);
    } else if (mapSelectionType === 'arrival') {
      setArrival(airport);
    }
    setShowMap(false);
    setMapSelectionType(null);
  };

  const handleMapClose = (open: boolean) => {
    setShowMap(open);
    if (!open) setMapSelectionType(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 py-3 sm:py-4 md:py-6 max-w-7xl">
        <header className="mb-3 sm:mb-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-2">
            <div className="flex items-center gap-2">
              <Plane className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Flight Planner</h1>
            </div>
            <div className="lg:hidden">
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="h-8 w-8">
                    <Menu className="h-4 w-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[85vw] sm:w-[380px]">
                  <SheetHeader>
                    <SheetTitle className="text-base">Rota Detayları</SheetTitle>
                    <SheetDescription className="text-xs">
                      Uçuş planınızın detaylı bilgileri
                    </SheetDescription>
                  </SheetHeader>
                  <div className="mt-4">
                    {departure && arrival ? (
                      <RouteDetails
                        segments={routeData.segments}
                        totalDistance={routeData.totalDistance}
                        estimatedTime={routeData.estimatedTime}
                        estimatedFuel={routeData.estimatedFuel}
                        averageSpeed={averageSpeed}
                      />
                    ) : (
                      <EmptyState
                        description="Rota bilgilerini görmek için kalkış ve varış havaalanlarını seçin."
                      />
                    )}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground text-center">
            Microsoft Flight Simulator 2024 için rota planlama ve hesaplama aracı
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4">
          <div className="lg:col-span-2 space-y-3 sm:space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Map className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  <CardTitle className="text-lg sm:text-xl">Uçuş Planı</CardTitle>
                </div>
                <CardDescription className="hidden sm:block text-xs">
                  Kalkış ve varış havaalanlarınızı seçin
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <AirportSearch
                    label="Kalkış Havaalanı"
                    value={departure}
                    onChange={setDeparture}
                    placeholder="Kalkış havaalanı seçin..."
                    onMapClick={() => handleOpenMap('departure')}
                    mapButtonLabel="Haritadan Seç"
                  />
                  <AirportSearch
                    label="Varış Havaalanı"
                    value={arrival}
                    onChange={setArrival}
                    placeholder="Varış havaalanı seçin..."
                    onMapClick={() => handleOpenMap('arrival')}
                    mapButtonLabel="Haritadan Seç"
                  />
                </div>
                <Separator />
                <WaypointManager
                  waypoints={waypoints}
                  onAdd={handleAddWaypoint}
                  onRemove={handleRemoveWaypoint}
                />
              </CardContent>
            </Card>

            <FlightSettings
              averageSpeed={averageSpeed}
              fuelBurnRate={fuelBurnRate}
              onSpeedChange={setAverageSpeed}
              onFuelBurnChange={setFuelBurnRate}
            />
          </div>

          <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-4">
              <Card>
                <CardContent className="pt-4">
                  {departure && arrival ? (
                    <RouteDetails
                      segments={routeData.segments}
                      totalDistance={routeData.totalDistance}
                      estimatedTime={routeData.estimatedTime}
                      estimatedFuel={routeData.estimatedFuel}
                      averageSpeed={averageSpeed}
                    />
                  ) : (
                    <EmptyState
                      description="Rota bilgilerini görmek için kalkış ve varış havaalanlarını seçin."
                    />
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <footer className="mt-6 sm:mt-8 text-center text-[10px] sm:text-xs text-muted-foreground">
          <p>Microsoft Flight Simulator 2024 için geliştirilmiştir. Haversine formülü ile mesafe hesaplamaları yapılmaktadır.</p>
        </footer>
      </div>

      <Dialog open={showMap} onOpenChange={handleMapClose}>
        <DialogContent className="max-w-[95vw] sm:max-w-6xl h-[90vh] sm:h-[85vh] p-0 flex flex-col">
          <DialogHeader className="px-3 sm:px-4 pt-3 sm:pt-4 pb-3 border-b">
            <DialogTitle className="text-base sm:text-lg">
              {mapSelectionType === 'departure' ? 'Kalkış' : 'Varış'} Havaalanı Seçin
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Haritadan bir havaalanı seçmek için marker'a tıklayın
            </DialogDescription>
          </DialogHeader>
          <div className="flex-1 p-2 sm:p-3 overflow-hidden min-h-0">
            <AirportMap
              departure={departure}
              arrival={arrival}
              waypoints={waypoints.map(w => ({
                latitude: w.latitude,
                longitude: w.longitude,
                name: w.name,
              }))}
              onAirportSelect={handleMapAirportSelect}
              selectedType={mapSelectionType}
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
