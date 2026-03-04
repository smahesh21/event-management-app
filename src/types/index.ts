export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  createdBy: string;
  locationName?: string;
}

export interface EventFormData {
  title: string;
  description: string;
  date: string;
  locationName?: string;
}

export type EventLocation = {
  id: string;
  name: string;
  city: string;
  image: string;
  price: number;
  accommodation: boolean;
  capacity: number;
  description: string;
  latitude: number;
  longitude: number;
};

export interface PaginationResult<T> {
  data: T[];
  totalPages: number;
  currentPage: number;
  totalItems: number;
}
