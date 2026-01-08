
import { HistoricalPlace } from './types';

export const WORLD_DATA_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

export const COLORS = [
  '#FF6B6B', // Red
  '#4ECDC4', // Teal
  '#FFE66D', // Yellow
  '#FF9F43', // Orange
  '#A29BFE', // Purple
  '#55E6C1', // Mint
  '#FD79A8', // Pink
  '#74B9FF', // Sky Blue
];

export const OCEANS_COLOR = '#1e293b';
export const GLOBE_GRATICULE_COLOR = 'rgba(255, 255, 255, 0.05)';

export const HISTORICAL_PLACES: HistoricalPlace[] = [
  { id: 'pyramids', name: 'Great Pyramids', country: 'Egypt', coordinates: [31.1342, 29.9792], thumbnailUrl: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=150&q=80' },
  { id: 'great-wall', name: 'Great Wall of China', country: 'China', coordinates: [116.5704, 40.4319], thumbnailUrl: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=150&q=80' },
  { id: 'machu-picchu', name: 'Machu Picchu', country: 'Peru', coordinates: [-72.5450, -13.1631], thumbnailUrl: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=150&q=80' },
  { id: 'colosseum', name: 'The Colosseum', country: 'Italy', coordinates: [12.4922, 41.8902], thumbnailUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=150&q=80' },
  { id: 'taj-mahal', name: 'Taj Mahal', country: 'India', coordinates: [78.0422, 27.1751], thumbnailUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=150&q=80' },
  { id: 'stonehenge', name: 'Stonehenge', country: 'United Kingdom', coordinates: [-1.8262, 51.1789], thumbnailUrl: 'https://images.unsplash.com/photo-1599833975787-5c143f373c30?auto=format&fit=crop&w=150&q=80' },
  { id: 'statue-liberty', name: 'Statue of Liberty', country: 'USA', coordinates: [-74.0445, 40.6892], thumbnailUrl: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=150&q=80' },
  { id: 'chichen-itza', name: 'Chichén Itzá', country: 'Mexico', coordinates: [-88.5678, 20.6843], thumbnailUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=150&q=80' },
  { id: 'eiffel-tower', name: 'Eiffel Tower', country: 'France', coordinates: [2.2945, 48.8584], thumbnailUrl: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=150&q=80' },
  { id: 'petra', name: 'Petra', country: 'Jordan', coordinates: [35.4444, 30.3285], thumbnailUrl: 'https://images.unsplash.com/photo-1580971614961-517c18961d37?auto=format&fit=crop&w=150&q=80' },
  { id: 'angkor-wat', name: 'Angkor Wat', country: 'Cambodia', coordinates: [103.8670, 13.4125], thumbnailUrl: 'https://images.unsplash.com/photo-1540081227221-70071bf9d338?auto=format&fit=crop&w=150&q=80' },
  { id: 'easter-island', name: 'Easter Island', country: 'Chile', coordinates: [-109.3497, -27.1127], thumbnailUrl: 'https://images.unsplash.com/photo-1580619305218-8423a7f79b0f?auto=format&fit=crop&w=150&q=80' }
];
