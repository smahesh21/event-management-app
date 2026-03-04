import React, { useEffect, useState } from 'react';
import { EventLocation } from '../types';
import { fetchNearbyPlaces, NearbyPlaces } from '../services/locationApi';

interface LocationSidebarProps {
  location: EventLocation | null;
  isOpen: boolean;
  onClose: () => void;
  onSelect: (location: EventLocation) => void;
}

const LocationSidebar: React.FC<LocationSidebarProps> = ({
  location,
  isOpen,
  onClose,
  onSelect,
}) => {
  const [nearbyPlaces, setNearbyPlaces] = useState<NearbyPlaces | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState(false);

  useEffect(() => {
    if (!location) return;

    setNearbyPlaces(null);
    setFetchError(false);
    setLoading(true);

    fetchNearbyPlaces(location.latitude, location.longitude)
      .then((places) => {
        setNearbyPlaces(places);
      })
      .catch(() => {
        setFetchError(true);
        setNearbyPlaces({ hotels: [], landmarks: [] });
      })
      .finally(() => setLoading(false));
  }, [location]);

  if (!isOpen || !location) return null;

  return (
    <>
      <div className="sidebar-overlay" onClick={onClose} />
      <div className="location-sidebar">
        <button
          className="sidebar-close"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          &times;
        </button>

        <img
          src={location.image}
          alt={location.name}
          className="sidebar-img"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              'https://picsum.photos/seed/fallback/600/300';
          }}
        />

        <div className="sidebar-content">
          <h2 className="sidebar-title">{location.name}</h2>
          <p className="sidebar-city">{location.city}</p>

          <div className="sidebar-meta">
            <span>&#8377;{location.price.toLocaleString('en-IN')}</span>
            <span>Capacity: {location.capacity.toLocaleString()}</span>
            <span>
              {location.accommodation
                ? 'Accommodation available'
                : 'No accommodation'}
            </span>
          </div>

          <p className="sidebar-description">{location.description}</p>

          {loading && (
            <p className="nearby-loading">Loading nearby places...</p>
          )}

          {fetchError && (
            <p className="nearby-error">
              Could not load nearby places. Check your connection.
            </p>
          )}

          {nearbyPlaces && !loading && (
            <>
              <div className="nearby-section">
                <h4>Nearby Hotels</h4>
                {nearbyPlaces.hotels.length > 0 ? (
                  <ul>
                    {nearbyPlaces.hotels.map((hotel, i) => (
                      <li key={i}>{hotel}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No hotels found nearby.</p>
                )}
              </div>

              <div className="nearby-section">
                <h4>Nearby Landmarks</h4>
                {nearbyPlaces.landmarks.length > 0 ? (
                  <ul>
                    {nearbyPlaces.landmarks.map((landmark, i) => (
                      <li key={i}>{landmark}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No landmarks found nearby.</p>
                )}
              </div>
            </>
          )}

          <button
            className="btn btn-primary btn-full"
            onClick={() => onSelect(location)}
          >
            Select This Location
          </button>
        </div>
      </div>
    </>
  );
};

export default LocationSidebar;
