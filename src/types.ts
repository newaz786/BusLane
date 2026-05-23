export type TabType = 'home' | 'search' | 'live-board' | 'route-map' | 'alerts' | 'download';

export interface RouteInfo {
  id: string;
  badge: string;
  from: string;
  to: string;
  nextDeparture: string;
  duration: string;
  frequency: string;
  stops: string[];
}

export interface DepartureItem {
  route: string;
  destination: string;
  scheduled: string;
  expected: string;
  status: 'ON TIME' | 'DELAYED' | 'CANCELLED';
  platform: string;
}

export interface StationData {
  id: string;
  name: string;
  departures: DepartureItem[];
}

export interface ServiceAlert {
  id: string;
  severity: 'MAJOR' | 'MINOR' | 'GOOD';
  routes: string[];
  title: string;
  description: string;
  affectedStops: string[];
  lastUpdated: string;
}

export interface RouteStop {
  name: string;
  isTerminus?: boolean;
  isInterchange?: boolean;
  x: number; // For SVG rendering
  y: number; // For SVG rendering
}

export interface MapRoute {
  id: string;
  badge: string;
  name: string;
  frequency: string;
  color: string;
  stops: RouteStop[];
}
