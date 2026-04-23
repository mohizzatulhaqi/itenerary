import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const locations = [
  { name: 'Surabaya', coords: [-7.26533, 112.75231] as [number, number], description: 'Titik awal perjalanan di stasiun kereta.' },
  { name: 'Ngadiluwih', coords: [-7.904226, 111.988458] as [number, number], description: 'Pemberhentian perjalanan ke tujuan.' },
  { name: 'Pantai Sine', coords: [-8.1333, 111.9167] as [number, number], description: 'Keindahan pesisir dan suasana matahari terbenam di Tulungagung.' },
  { name: 'Simpang Lima Gumul', coords: [-7.8167, 112.0550] as [number, number], description: 'Parisnya Jawa Timur.' },
];

const routePath = locations.map(loc => loc.coords);

const InteractiveMap: React.FC = () => {
  return (
    <div className="relative bg-white/10 p-4 rounded-3xl border border-white/20 backdrop-blur-sm">
      <MapContainer
        center={[-7.8, 112.3]}
        zoom={8}
        style={{ height: '400px', width: '100%', borderRadius: '1rem' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <Polyline
          positions={routePath}
          color="#ADE8F4"
          weight={4}
          opacity={0.8}
          dashArray="10, 5"
        />
        
        {locations.map((location, index) => (
          <Marker key={index} position={location.coords}>
            <Popup>
              <div className="text-center">
                <h3 className="font-bold text-lg mb-1">{location.name}</h3>
                <p className="text-sm text-gray-600">{location.description}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default InteractiveMap;
