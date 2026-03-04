import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import LocationCard from '../components/LocationCard';
import LocationSidebar from '../components/LocationSidebar';
import { eventLocations } from '../data/eventLocations';
import { EventLocation } from '../types';

const LocationSelectionPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedLocation, setSelectedLocation] =
    useState<EventLocation | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleViewDetails = (location: EventLocation): void => {
    setSelectedLocation(location);
    setIsSidebarOpen(true);
  };

  const handleCloseSidebar = (): void => {
    setIsSidebarOpen(false);
  };

  const handleSelectLocation = (location: EventLocation): void => {
    localStorage.setItem(
      'selectedEventLocation',
      JSON.stringify({
        name: location.name,
        city: location.city,
        price: location.price,
      })
    );
    navigate('/events');
  };

  return (
    <Layout>
      <div className="page-header">
        <h2>Select Event Location</h2>
        <button
          className="btn btn-secondary"
          onClick={() => navigate('/events')}
        >
          Back to Events
        </button>
      </div>

      <div className="location-grid">
        {eventLocations.map((location) => (
          <LocationCard
            key={location.id}
            location={location}
            onViewDetails={handleViewDetails}
          />
        ))}
      </div>

      <LocationSidebar
        location={selectedLocation}
        isOpen={isSidebarOpen}
        onClose={handleCloseSidebar}
        onSelect={handleSelectLocation}
      />
    </Layout>
  );
};

export default LocationSelectionPage;
