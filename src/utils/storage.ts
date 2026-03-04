import { User, Event } from '../types';

export function getUsers(): User[] {
  const data = localStorage.getItem('users');
  return data ? (JSON.parse(data) as User[]) : [];
}

export function saveUsers(users: User[]): void {
  localStorage.setItem('users', JSON.stringify(users));
}

export function getEvents(): Event[] {
  const data = localStorage.getItem('events');
  return data ? (JSON.parse(data) as Event[]) : [];
}

export function saveEvents(events: Event[]): void {
  localStorage.setItem('events', JSON.stringify(events));
}
