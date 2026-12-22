/**
 * Common type definitions for VoyageAI
 */

export interface Trip {
  id: string
  name: string
  destination: string
  startDate: Date
  endDate: Date
  description?: string
}

export interface Location {
  id: string
  name: string
  latitude: number
  longitude: number
  country: string
  region: string
}

export interface Itinerary {
  id: string
  tripId: string
  day: number
  activities: Activity[]
}

export interface Activity {
  id: string
  title: string
  description: string
  location: Location
  startTime: Date
  endTime: Date
  category: string
}

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  GUEST = 'guest',
}

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  createdAt: Date
}
