import React from "react";
import Layout from "../components/Layout/Layout";
import { getEvents } from "../utils/storage";
import { getToken } from "../utils/auth";
import { Event } from "../types";
import { useDataHook } from "../hooks/useDataHook";

const Home: React.FC = () => {
  const userId = getToken();
  const allEvents = getEvents();
  const myEvents: Event[] = allEvents.filter((e) => e.createdBy === userId);

  const today = new Date().toISOString().split("T")[0] as string;

  const upcomingEvents: Event[] = myEvents.filter((e) => e.date > today);
  const completedEvents: Event[] = myEvents.filter((e) => e.date <= today);
  const timer = useDataHook();
  return (
    <Layout>
      <h2>{`Dashboard ${timer}`}</h2>

      <div className="stats-bar">
        <div className="stat-card">
          <span className="stat-number">{myEvents.length}</span>
          <span className="stat-label">Total Events</span>
        </div>
        <div className="stat-card stat-upcoming">
          <span className="stat-number">{upcomingEvents.length}</span>
          <span className="stat-label">Upcoming</span>
        </div>
        <div className="stat-card stat-completed">
          <span className="stat-number">{completedEvents.length}</span>
          <span className="stat-label">Completed</span>
        </div>
      </div>

      <div className="home-sections">
        <section className="home-section">
          <h3 className="section-title upcoming-title">
            Upcoming Events
            <span className="badge">{upcomingEvents.length}</span>
          </h3>
          {upcomingEvents.length === 0 ? (
            <p className="empty-msg">No upcoming events.</p>
          ) : (
            <ul className="event-list">
              {upcomingEvents.map((event) => (
                <li key={event.id} className="event-card">
                  <strong>{event.title}</strong>
                  <p>{event.description}</p>
                  <span className="event-date">{event.date}</span>
                  {event.locationName && (
                    <span className="event-location-tag">
                      {event.locationName}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="home-section">
          <h3 className="section-title completed-title">
            Completed Events
            <span className="badge">{completedEvents.length}</span>
          </h3>
          {completedEvents.length === 0 ? (
            <p className="empty-msg">No completed events.</p>
          ) : (
            <ul className="event-list">
              {completedEvents.map((event) => (
                <li key={event.id} className="event-card completed">
                  <strong>{event.title}</strong>
                  <p>{event.description}</p>
                  <span className="event-date">{event.date}</span>
                  {event.locationName && (
                    <span className="event-location-tag">
                      {event.locationName}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </Layout>
  );
};

export default Home;
