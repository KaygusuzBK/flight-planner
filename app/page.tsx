'use client';

import { useState, useMemo } from 'react';
import { Airport, Waypoint } from './types';
import {
  calculateRoute,
  calculateTotalDistance,
  calculateEstimatedTime,
  calculateEstimatedFuel,
} from './lib/calculations';
import AirportSearch from './components/AirportSearch';
import WaypointManager from './components/WaypointManager';
import RouteDetails from './components/RouteDetails';
import FlightSettings from './components/FlightSettings';
import dynamic from 'next/dynamic';
import { Plane, Map, Menu } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

// Leaflet SSR sorununu önlemek için dynamic import
const AirportMap = dynamic(() => import('./components/AirportMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-muted rounded-lg">
      <p className="text-muted-foreground">Harita yükleniyor...</p>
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

  // Waypoint ekleme
  const handleAddWaypoint = (waypointData: Omit<Waypoint, 'id'>) => {
    const newWaypoint: Waypoint = {
      ...waypointData,
      id: `waypoint-${Date.now()}-${Math.random()}`,
    };
    setWaypoints([...waypoints, newWaypoint]);
  };

  // Waypoint silme
  const handleRemoveWaypoint = (id: string) => {
    setWaypoints(waypoints.filter((w) => w.id !== id));
  };

  // Harita açma
  const handleOpenMap = (type: 'departure' | 'arrival') => {
    setMapSelectionType(type);
    setShowMap(true);
  };

  // Haritadan havaalanı seçme
  const handleMapAirportSelect = (airport: Airport) => {
    if (mapSelectionType === 'departure') {
      setDeparture(airport);
    } else if (mapSelectionType === 'arrival') {
      setArrival(airport);
    }
    setShowMap(false);
    setMapSelectionType(null);
  };

  // Rota hesaplamaları
  const routeData = useMemo(() => {
    if (!departure || !arrival) {
      return {
        segments: [],
        totalDistance: 0,
        estimatedTime: 0,
        estimatedFuel: 0,
      };
    }

    const segments = calculateRoute(departure, arrival, waypoints);
    const totalDistance = calculateTotalDistance(segments);
    const estimatedTime = calculateEstimatedTime(totalDistance, averageSpeed);
    const estimatedFuel = calculateEstimatedFuel(totalDistance, estimatedTime, fuelBurnRate);

    return {
      segments,
      totalDistance,
      estimatedTime,
      estimatedFuel,
    };
  }, [departure, arrival, waypoints, averageSpeed, fuelBurnRate]);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8 max-w-7xl">
        {/* Header - Mobile optimized */}
        <header className="mb-4 sm:mb-6 md:mb-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-3 sm:mb-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <Plane className="h-6 w-6 sm:h-8 sm:w-8 md:h-10 md:w-10 text-primary" />
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                Flight Planner
              </h1>
            </div>
            {/* Mobile menu button */}
            <div className="lg:hidden">
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[85vw] sm:w-[400px]">
                  <SheetHeader>
                    <SheetTitle>Rota Detayları</SheetTitle>
                    <SheetDescription>
                      Uçuş planınızın detaylı bilgileri
                    </SheetDescription>
                  </SheetHeader>
                  <div className="mt-6">
                    {departure && arrival ? (
                      <RouteDetails
                        segments={routeData.segments}
                        totalDistance={routeData.totalDistance}
                        estimatedTime={routeData.estimatedTime}
                        estimatedFuel={routeData.estimatedFuel}
                        averageSpeed={averageSpeed}
                      />
                    ) : (
                      <div className="text-center py-12">
                        <Plane className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
                        <p className="text-muted-foreground text-sm">
                          Rota bilgilerini görmek için kalkış ve varış havaalanlarını seçin.
                        </p>
                      </div>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground text-center">
            Microsoft Flight Simulator 2024 için rota planlama ve hesaplama aracı
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Sol Panel - Girişler */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* Havaalanı Seçimi */}
            <Card>
              <CardHeader className="pb-4 sm:pb-6">
                <div className="flex items-center gap-2">
                  <Map className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                  <CardTitle className="text-xl sm:text-2xl">Uçuş Planı</CardTitle>
                </div>
                <CardDescription className="hidden sm:block">
                  Kalkış ve varış havaalanlarınızı seçin
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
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

                {/* Waypoint Yönetimi */}
                <WaypointManager
                  waypoints={waypoints}
                  onAdd={handleAddWaypoint}
                  onRemove={handleRemoveWaypoint}
                />
              </CardContent>
            </Card>

            {/* Uçuş Ayarları */}
            <FlightSettings
              averageSpeed={averageSpeed}
              fuelBurnRate={fuelBurnRate}
              onSpeedChange={setAverageSpeed}
              onFuelBurnChange={setFuelBurnRate}
            />
          </div>

          {/* Sağ Panel - Sonuçlar - Desktop only */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-6">
              <Card>
                <CardContent className="pt-6">
                  {departure && arrival ? (
                    <RouteDetails
                      segments={routeData.segments}
                      totalDistance={routeData.totalDistance}
                      estimatedTime={routeData.estimatedTime}
                      estimatedFuel={routeData.estimatedFuel}
                      averageSpeed={averageSpeed}
                    />
                  ) : (
                    <div className="text-center py-12">
                      <Plane className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
                      <p className="text-muted-foreground text-sm">
                        Rota bilgilerini görmek için kalkış ve varış havaalanlarını seçin.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 sm:mt-12 text-center text-xs sm:text-sm text-muted-foreground">
          <p>
            Microsoft Flight Simulator 2024 için geliştirilmiştir. Haversine formülü ile mesafe hesaplamaları yapılmaktadır.
          </p>
        </footer>
      </div>

      {/* Harita Modal - shadcn Dialog */}
      <Dialog open={showMap} onOpenChange={(open) => {
        setShowMap(open);
        if (!open) setMapSelectionType(null);
      }}>
        <DialogContent className="max-w-[95vw] sm:max-w-6xl h-[90vh] sm:h-[85vh] p-0 flex flex-col">
          <DialogHeader className="px-4 sm:px-6 pt-4 sm:pt-6 pb-4 border-b">
            <DialogTitle>
              {mapSelectionType === 'departure' ? 'Kalkış' : 'Varış'} Havaalanı Seçin
            </DialogTitle>
            <DialogDescription>
              Haritadan bir havaalanı seçmek için marker'a tıklayın
            </DialogDescription>
          </DialogHeader>
          <div className="flex-1 p-2 sm:p-4 overflow-hidden min-h-0">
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
