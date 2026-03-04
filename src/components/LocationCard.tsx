import React from 'react';
import { EventLocation } from '../types';

interface LocationCardProps {
  location: EventLocation;
  onViewDetails: (location: EventLocation) => void;
}

const LocationCard: React.FC<LocationCardProps> = ({ location, onViewDetails }) => {
  return (
    <div className="location-card">
      <img
        src={location.image}
        alt={location.name}
        className="location-card-img"
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).src =
            'https://picsum.photos/seed/fallback/600/300';
        }}
      />
      <div className="location-card-body">
        <h3 className="location-card-name">{location.name}</h3>
        <p className="location-card-city">{location.city}</p>
        <p className="location-card-price">
          &#8377;{location.price.toLocaleString('en-IN')}
        </p>
        <p className="location-card-desc">
          {location.description.length > 90
            ? `${location.description.substring(0, 90)}...`
            : location.description}
        </p>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => onViewDetails(location)}
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default LocationCard;
