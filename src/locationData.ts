import { Branch, County } from './types';

// Dummy coordinates for Buffalo area locations (Western New York)
// These are approximate coordinates - you can replace them with actual ones later
export const branchLocations: Branch[] = [
  // Erie County - Column 1
  { id: '1', name: 'Buffalo', county: 'Erie County', lat: 42.8864, lng: -78.8784 },
  { id: '2', name: 'Hamburg', county: 'Erie County', lat: 42.7156, lng: -78.8294 },
  { id: '3', name: 'Depew', county: 'Erie County', lat: 42.9040, lng: -78.6922 },
  { id: '4', name: 'Alden', county: 'Erie County', lat: 42.9000, lng: -78.4914 },
  { id: '5', name: 'East Aurora', county: 'Erie County', lat: 42.7678, lng: -78.6136 },
  
  // Erie County - Column 2
  { id: '6', name: 'Amherst', county: 'Erie County', lat: 43.0045, lng: -78.7992 },
  { id: '7', name: 'Orchard Park', county: 'Erie County', lat: 42.7673, lng: -78.7439 },
  { id: '8', name: 'Kenmore', county: 'Erie County', lat: 42.9656, lng: -78.8697 },
  { id: '9', name: 'Clarence', county: 'Erie County', lat: 43.0067, lng: -78.6222 },
  { id: '10', name: 'Blasdell', county: 'Erie County', lat: 42.7973, lng: -78.8236 },
  
  // Erie County - Column 3
  { id: '11', name: 'Cheektowaga', county: 'Erie County', lat: 42.9034, lng: -78.7542 },
  { id: '12', name: 'West Seneca', county: 'Erie County', lat: 42.8495, lng: -78.7495 },
  { id: '13', name: 'Lackawanna', county: 'Erie County', lat: 42.8256, lng: -78.8234 },
  { id: '14', name: 'Elma', county: 'Erie County', lat: 42.8273, lng: -78.6361 },
  { id: '15', name: 'Sloan', county: 'Erie County', lat: 42.8934, lng: -78.7928 },
  
  // Erie County - Column 4
  { id: '16', name: 'Tonawanda (Town & City)', county: 'Erie County', lat: 43.0106, lng: -78.8803 },
  { id: '17', name: 'Lancaster', county: 'Erie County', lat: 42.9006, lng: -78.6711 },
  { id: '18', name: 'Grand Island', county: 'Erie County', lat: 43.0323, lng: -78.9595 },
  { id: '19', name: 'Evans', county: 'Erie County', lat: 42.6628, lng: -79.0253 },
  { id: '20', name: 'Williamsville', county: 'Erie County', lat: 42.9639, lng: -78.7378 },
];

// Group branches by county
export const countiesByRegion: County[] = [
  {
    name: 'Erie County',
    branches: branchLocations.filter(b => b.county === 'Erie County')
  }
];

// Default map center (Buffalo, NY)
export const DEFAULT_CENTER = {
  lat: 42.8864,
  lng: -78.8784
};

export const DEFAULT_ZOOM = 10;
export const FOCUSED_ZOOM = 14;
