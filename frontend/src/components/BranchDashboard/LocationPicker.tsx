import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Country, State, City } from 'country-state-city';
import { Label } from '@/components/ui/label';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";

interface LocationPickerProps {
  latitude: number | null;
  longitude: number | null;
  country: string;
  city: string;
  province: string;
  onChange: (data: { latitude: number; longitude: number; country: string; city: string; province: string }) => void;
}

export const LocationPicker: React.FC<LocationPickerProps> = ({ 
  latitude, 
  longitude, 
  country, 
  city, 
  province, 
  onChange 
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  const [pos, setPos] = useState<[number, number]>([latitude || 5.3484, longitude || -4.0305]);

  const countries = Country.getAllCountries();
  const [states, setStates] = useState<any[]>([]);
  const [cities, setCities] = useState<any[]>([]);

  const selectedCountry = countries.find(c => c.name === country) || countries.find(c => c.isoCode === 'CI');
  const selectedState = states.find(s => s.name === province);

  // Initialize Map
  useEffect(() => {
    if (!mapRef.current || leafletMap.current) return;

    leafletMap.current = L.map(mapRef.current).setView(pos, 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(leafletMap.current);

    const DefaultIcon = L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41]
    });

    markerRef.current = L.marker(pos, { icon: DefaultIcon }).addTo(leafletMap.current);

    leafletMap.current.on('click', (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;
      setPos([lat, lng]);
      if (markerRef.current) markerRef.current.setLatLng(e.latlng);
      leafletMap.current?.flyTo(e.latlng, leafletMap.current.getZoom());
      onChange({ latitude: lat, longitude: lng, country, city, province });
    });

    return () => {
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
    };
  }, []);

  // Update marker if pos changes from props
  useEffect(() => {
    if (latitude !== null && longitude !== null) {
      const newPos: [number, number] = [latitude, longitude];
      setPos(newPos);
      if (markerRef.current) markerRef.current.setLatLng(newPos);
      if (leafletMap.current) leafletMap.current.setView(newPos, leafletMap.current.getZoom());
    }
  }, [latitude, longitude]);

  useEffect(() => {
    if (selectedCountry) {
      setStates(State.getStatesOfCountry(selectedCountry.isoCode));
    }
  }, [country]);

  useEffect(() => {
    if (selectedCountry && selectedState) {
      setCities(City.getCitiesOfState(selectedCountry.isoCode, selectedState.isoCode));
    }
  }, [province, country]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-3">
          <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1">Country</Label>
          <Select 
            value={selectedCountry?.isoCode} 
            onValueChange={(val) => {
              const c = countries.find(x => x.isoCode === val);
              if (c) onChange({ latitude: pos[0], longitude: pos[1], country: c.name, city: '', province: '' });
            }}
          >
            <SelectTrigger className="h-14 bg-muted/30 border border-border rounded-2xl text-sm font-bold">
              <SelectValue placeholder="Select Country" />
            </SelectTrigger>
            <SelectContent className="max-h-[300px]">
              {countries.map(c => (
                <SelectItem key={c.isoCode} value={c.isoCode}>{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1">Province / State</Label>
          <Select 
            value={selectedState?.isoCode} 
            onValueChange={(val) => {
              const s = states.find(x => x.isoCode === val);
              if (s) onChange({ latitude: pos[0], longitude: pos[1], country, city: '', province: s.name });
            }}
          >
            <SelectTrigger className="h-14 bg-muted/30 border border-border rounded-2xl text-sm font-bold">
              <SelectValue placeholder="Select Province" />
            </SelectTrigger>
            <SelectContent className="max-h-[300px]">
              {states.map(s => (
                <SelectItem key={s.isoCode} value={s.isoCode}>{s.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1">City</Label>
          <Select 
            value={city} 
            onValueChange={(val) => onChange({ latitude: pos[0], longitude: pos[1], country, city: val, province })}
          >
            <SelectTrigger className="h-14 bg-muted/30 border border-border rounded-2xl text-sm font-bold">
              <SelectValue placeholder="Select City" />
            </SelectTrigger>
            <SelectContent className="max-h-[300px]">
              {cities.map(c => (
                <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-3">
        <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1">Pin Location on Map</Label>
        <div 
          ref={mapRef}
          className="h-[400px] w-full rounded-3xl overflow-hidden border border-border shadow-sm z-0 relative"
        />
        <p className="text-[10px] text-muted-foreground font-medium italic">
          * Click on the map to set the exact delivery coordinates.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6 pt-4 border-t border-border/50">
        <div className="space-y-2">
          <Label className="text-[10px] uppercase tracking-widest text-muted-foreground opacity-70">Latitude</Label>
          <div className="h-12 px-4 bg-muted/20 border border-border/50 rounded-xl flex items-center font-mono text-sm text-primary">
            {pos[0].toFixed(6)}
          </div>
        </div>
        <div className="space-y-2">
          <Label className="text-[10px] uppercase tracking-widest text-muted-foreground opacity-70">Longitude</Label>
          <div className="h-12 px-4 bg-muted/20 border border-border/50 rounded-xl flex items-center font-mono text-sm text-primary">
            {pos[1].toFixed(6)}
          </div>
        </div>
      </div>
    </div>
  );
};
