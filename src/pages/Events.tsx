import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout/Layout';
import EventForm from '../components/EventForm';
import { getEvents, saveEvents } from '../utils/storage';
import { getToken } from '../utils/auth';
import { Event, EventFormData } from '../types';

interface FormRestore {
  title: string;
  description: string;
  date: string;
  locationName: string;
}

const Events: React.FC = () => {
  const userId = getToken() ?? '';

  const [events, setEvents] = useState<Event[]>(() =>
    getEvents().filter((e) => e.createdBy === userId)
  );
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | undefined>(undefined);
  const [formRestore, setFormRestore] = useState<FormRestore | undefined>(undefined);

  // Restore form state when returning from /locations
  useEffect(() => {
    const pendingRaw = localStorage.getItem('pendingEventForm');
    const selectedRaw = localStorage.getItem('selectedEventLocation');

    if (!pendingRaw) return;

    const pending = JSON.parse(pendingRaw) as {
      title: string;
      description: string;
      date: string;
      locationName: string;
      editingEventId?: string;
    };
    const selected = selectedRaw
      ? (JSON.parse(selectedRaw) as { name: string; city: string; price: number })
      : null;

    localStorage.removeItem('pendingEventForm');
    if (selectedRaw) localStorage.removeItem('selectedEventLocation');

    const locationName = selected?.name ?? pending.locationName ?? '';

    const restore: FormRestore = {
      title: pending.title ?? '',
      description: pending.description ?? '',
      date: pending.date ?? '',
      locationName,
    };

    if (pending.editingEventId) {
      const event = getEvents().find((e) => e.id === pending.editingEventId);
      if (event) setEditingEvent(event);
    }

    setFormRestore(restore);
    setShowForm(true);
  }, []);

  const openCreateForm = (): void => {
    setEditingEvent(undefined);
    setFormRestore(undefined);
    setShowForm(true);
  };

  const openEditForm = (event: Event): void => {
    setEditingEvent(event);
    setFormRestore(undefined);
    setShowForm(true);
  };

  const handleCancel = (): void => {
    setShowForm(false);
    setEditingEvent(undefined);
    setFormRestore(undefined);
  };

  const handleDelete = (id: string): void => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;

    const allEvents = getEvents();
    const updated = allEvents.filter((e) => e.id !== id);
    saveEvents(updated);
    setEvents(updated.filter((e) => e.createdBy === userId));
  };

  const handleSubmit = (data: EventFormData): void => {
    const allEvents = getEvents();

    if (editingEvent) {
      const updated = allEvents.map((e) =>
        e.id === editingEvent.id ? { ...e, ...data } : e
      );
      saveEvents(updated);
      setEvents(updated.filter((e) => e.createdBy === userId));
    } else {
      const newEvent: Event = {
        id: crypto.randomUUID(),
        createdBy: userId,
        ...data,
      };
      const updated = [...allEvents, newEvent];
      saveEvents(updated);
      setEvents((prev) => [...prev, newEvent]);
    }

    setShowForm(false);
    setEditingEvent(undefined);
    setFormRestore(undefined);
  };

  return (
    <Layout>
      <div className="page-header">
        <h2>My Events</h2>
        <button className="btn btn-primary" onClick={openCreateForm}>
          + Create Event
        </button>
      </div>

      {showForm && (
        <EventForm
          existingEvent={editingEvent}
          formRestore={formRestore}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Date</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.length === 0 ? (
              <tr>
                <td colSpan={5} className="empty-cell">
                  No events yet. Click &quot;+ Create Event&quot; to get started.
                </td>
              </tr>
            ) : (
              events.map((event) => (
                <tr key={event.id}>
                  <td>{event.title}</td>
                  <td>{event.description}</td>
                  <td>{event.date}</td>
                  <td>
                    {event.locationName ? (
                      <span className="event-location-tag">
                        {event.locationName}
                      </span>
                    ) : (
                      <span className="no-location">—</span>
                    )}
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => openEditForm(event)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(event.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
};

export default Events;
