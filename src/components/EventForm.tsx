import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Event, EventFormData } from '../types';

interface FormRestore {
  title: string;
  description: string;
  date: string;
  locationName: string;
}

interface EventFormProps {
  existingEvent?: Event;
  formRestore?: FormRestore;
  onSubmit: (data: EventFormData) => void;
  onCancel: () => void;
}

const EventForm: React.FC<EventFormProps> = ({
  existingEvent,
  formRestore,
  onSubmit,
  onCancel,
}) => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [locationName, setLocationName] = useState('');

  useEffect(() => {
    if (formRestore) {
      setTitle(formRestore.title);
      setDescription(formRestore.description);
      setDate(formRestore.date);
      setLocationName(formRestore.locationName);
    } else if (existingEvent) {
      setTitle(existingEvent.title);
      setDescription(existingEvent.description);
      setDate(existingEvent.date);
      setLocationName(existingEvent.locationName ?? '');
    } else {
      setTitle('');
      setDescription('');
      setDate('');
      setLocationName('');
    }
  }, [existingEvent, formRestore]);

  const handleSelectLocation = (): void => {
    localStorage.setItem(
      'pendingEventForm',
      JSON.stringify({
        title,
        description,
        date,
        locationName,
        editingEventId: existingEvent?.id,
      })
    );
    navigate('/locations');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    onSubmit({ title, description, date, locationName: locationName || undefined });
  };

  const isEditMode = existingEvent !== undefined;

  return (
    <div className="event-form">
      <h3>{isEditMode ? 'Edit Event' : 'Create New Event'}</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="event-title">Title</label>
          <input
            id="event-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter event title"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="event-description">Description</label>
          <textarea
            id="event-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter event description"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="event-date">Date</label>
          <input
            id="event-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Event Location</label>
          <div className="location-selector">
            <input
              type="text"
              value={locationName}
              readOnly
              placeholder="No location selected"
            />
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleSelectLocation}
            >
              {locationName ? 'Change' : 'Select Location'}
            </button>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEditMode ? 'Update Event' : 'Create Event'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EventForm;
