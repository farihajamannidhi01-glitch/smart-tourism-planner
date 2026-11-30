import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import axios from 'axios';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapViewer = ({ location, destinationName }) => {
    const [coords, setCoords] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!location) return;

        const getCoords = async () => {
            try {
                const geoRes = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(location)}&count=1&format=json`);
                if (geoRes.data.results && geoRes.data.results.length > 0) {
                    const { latitude, longitude } = geoRes.data.results[0];
                    setCoords([latitude, longitude]);
                }
            } catch (err) {
                console.error("Map geocoding failed", err);
            } finally {
                setLoading(false);
            }
        };

        getCoords();
    }, [location]);

    if (loading) return <div className="card-glass p-10 flex-center h-[300px]"><div className="spinner"></div></div>;
    if (!coords) return <div className="card-glass p-10 text-center h-[300px] flex-center"><p className="text-muted">Map data not available for this location.</p></div>;

    return (
        <div className="card-glass overflow-hidden" style={{ height: '300px', borderRadius: 'var(--radius)' }}>
            <MapContainer center={coords} zoom={13} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                <Marker position={coords}>
                    <Popup>
                        <strong>{destinationName}</strong><br />
                        {location}
                    </Popup>
                </Marker>
            </MapContainer>
        </div>
    );
};

export default MapViewer;
