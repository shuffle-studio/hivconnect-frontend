import React, { useEffect, useState } from 'react';
import type { Provider } from '../../types/provider';
import { telHref, prettyPhone } from '../../lib/phone';

interface Props {
  providers: Provider[];
  filteredProviders: Provider[];
}

const ProviderMap: React.FC<Props> = ({ providers, filteredProviders }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [mapComponents, setMapComponents] = useState<any>(null);

  useEffect(() => {
    const loadMapComponents = async () => {
      if (typeof window !== 'undefined' && !isLoaded) {
        try {
          // Import Leaflet and React Leaflet dynamically
          const [leafletModule, reactLeafletModule] = await Promise.all([
            import('leaflet'),
            import('react-leaflet'),
            import('leaflet/dist/leaflet.css')
          ]);

          const L = leafletModule.default;

          // Fix for default markers in React Leaflet
          delete (L.Icon.Default.prototype as any)._getIconUrl;
          L.Icon.Default.mergeOptions({
            iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
            iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
            shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
          });

          // Create custom marker icons for different service types
          const createCustomIcon = (color: string) => {
            return L.divIcon({
              className: 'custom-marker',
              html: `
                <div style="
                  background-color: ${color};
                  width: 26px;
                  height: 26px;
                  border-radius: 50%;
                  border: 3px solid white;
                  box-shadow: 0 2px 4px rgba(0,0,0,0.3);
                "></div>
              `,
              iconSize: [26, 26],
              iconAnchor: [13, 13],
            });
          };

          // Determine service type and marker color
          const getMarkerColor = (provider: Provider) => {
            if (provider.services.medical_care.hiv_treatment) return '#5B2A73'; // Plum for treatment
            if (provider.services.prevention.hiv_testing) return '#4A7AC0'; // Blue for testing
            if (provider.services.support_services.case_management) return '#B45F00'; // Amber for support
            return '#6b7280'; // Gray for general services
          };

          setMapComponents({
            MapContainer: reactLeafletModule.MapContainer,
            TileLayer: reactLeafletModule.TileLayer,
            Marker: reactLeafletModule.Marker,
            Popup: reactLeafletModule.Popup,
            createCustomIcon,
            getMarkerColor,
            L
          });
          setIsLoaded(true);
        } catch (error) {
          console.error('Error loading map components:', error);
        }
      }
    };

    loadMapComponents();
  }, [isLoaded]);

  if (!isLoaded || !mapComponents) {
    return (
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-4 bg-gray-50 border-b">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Provider Locations</h3>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#5B2A73' }}></div>
              <span className="text-gray-700">HIV Treatment</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#4A7AC0' }}></div>
              <span className="text-gray-700">HIV Testing</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#B45F00' }}></div>
              <span className="text-gray-700">Support Services</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#6b7280' }}></div>
              <span className="text-gray-700">Other help</span>
            </div>
          </div>
        </div>
        <div className="w-full h-96 min-h-[400px] flex items-center justify-center bg-gray-100">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-2"></div>
            <p className="text-gray-600">Loading interactive map...</p>
          </div>
        </div>
      </div>
    );
  }

  const { MapContainer, TileLayer, Marker, Popup, createCustomIcon, getMarkerColor } = mapComponents;

  // One pin per building. Groups that share an address share a pin, and its popup
  // links to each profile. Listings with no fixed address stay off the map.
  const places = new Map<string, { position: [number, number]; providers: Provider[] }>();
  for (const provider of filteredProviders) {
    for (const { city, coordinates } of provider.locations) {
      if (city.trim() === 'Various' || !coordinates?.lat || !coordinates?.lng) continue;
      const key = `${coordinates.lat.toFixed(4)},${coordinates.lng.toFixed(4)}`;
      const place = places.get(key) ?? { position: [coordinates.lat, coordinates.lng], providers: [] };
      place.providers.push(provider);
      places.set(key, place);
    }
  }
  const pins = [...places.values()];
  const colors = ['#5B2A73', '#4A7AC0', '#B45F00', '#6b7280'];
  const pinColor = (here: Provider[]) => colors.find((c) => here.some((p) => getMarkerColor(p) === c));

  const view = pins.length > 1
    ? { bounds: pins.map((pin) => pin.position), boundsOptions: { padding: [24, 24] } }
    : { center: pins[0]?.position ?? [40.4637, -74.5409], zoom: 10 };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4 bg-gray-50 border-b">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Provider Locations</h3>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#5B2A73' }}></div>
            <span className="text-gray-700">HIV Treatment</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#4A7AC0' }}></div>
            <span className="text-gray-700">HIV Testing</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#B45F00' }}></div>
            <span className="text-gray-700">Support Services</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#6b7280' }}></div>
            <span className="text-gray-700">Other help</span>
          </div>
        </div>
        <p className="mt-2 text-sm text-gray-700">Tap a pin for the phone number and details. Zoom in where pins sit close together.</p>
      </div>
      
      <div className="w-full h-96 min-h-[400px]">
        <MapContainer
          {...view}
          style={{ height: '100%', width: '100%' }}
          className="leaflet-container"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {pins.map(({ position, providers: here }) => {
            const label = here.map((p) => p.name).join(', ');
            return (
              <Marker
                key={position.join()}
                position={position}
                icon={createCustomIcon(pinColor(here))}
                title={label}
                alt={label}
                eventHandlers={{ add: (e: any) => e.target.getElement()?.setAttribute('aria-label', label) }}
              >
                <Popup maxHeight={230} maxWidth={210} autoPanPaddingTopLeft={[50, 10]}>
                  {here.map((provider) => (
                    <div key={provider.id} className="py-2">
                      <h4 className="font-semibold text-gray-900 text-base">{provider.name}</h4>
                      <div className="text-sm text-gray-700 my-1">
                        {provider.locations[0].address}, {provider.locations[0].city.trim()}
                      </div>
                      <div className="flex flex-wrap gap-x-4 text-sm">
                        <a className="inline-block py-1.5 underline" href={telHref(provider.contact.phone)} aria-label={`Call ${provider.name}`}>
                          {prettyPhone(provider.contact.phone)}
                        </a>
                        <a className="inline-block py-1.5 underline" href={`/providers/${provider.id}/`} aria-label={`Hours and details for ${provider.name}`}>
                          Hours and details
                        </a>
                      </div>
                    </div>
                  ))}
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
};

export default ProviderMap;