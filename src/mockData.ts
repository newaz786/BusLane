import { RouteInfo, StationData, ServiceAlert, MapRoute, DepartureItem } from './types';

export const POPULAR_ROUTES: RouteInfo[] = [
  {
    id: '42',
    badge: '42',
    from: 'Central Station',
    to: 'Airport Terminal 2',
    nextDeparture: 'In 4 Mins',
    duration: '28 Mins',
    frequency: 'Every 10 mins',
    stops: ['Central Station', 'Bridge Street', 'Transit Hub', 'East Avenue', 'Industrial Park', 'Airport Terminal 2']
  },
  {
    id: '7x',
    badge: '7X',
    from: 'Westside Mall',
    to: 'City Centre',
    nextDeparture: 'In 8 Mins',
    duration: '15 Mins',
    frequency: 'Every 12 mins',
    stops: ['Westside Mall', 'River Street', 'Grand Plaza', 'High Street', 'City Centre']
  },
  {
    id: '101',
    badge: '101',
    from: 'University Campus',
    to: 'Central Station',
    nextDeparture: 'In 11 Mins',
    duration: '22 Mins',
    frequency: 'Every 15 mins',
    stops: ['University Campus', 'Science Park', 'Student Village', 'Bridge Street', 'Central Station']
  },
  {
    id: '88',
    badge: '88',
    from: 'Metro Depot',
    to: 'Business Park',
    nextDeparture: 'In 14 Mins',
    duration: '35 Mins',
    frequency: 'Every 8 mins',
    stops: ['Metro Depot', 'North Boulevard', 'North Hill', 'Transit Hub', 'Exchange Square', 'Business Park']
  },
  {
    id: '12',
    badge: '12',
    from: 'North Hill',
    to: 'Marina Cove',
    nextDeparture: 'In 3 Mins',
    duration: '40 Mins',
    frequency: 'Every 20 mins',
    stops: ['North Hill', 'High Street', 'Bridge Street', 'South Dock', 'Marina Cove']
  },
  {
    id: '24a',
    badge: '24A',
    from: 'Central Station',
    to: 'Business Park',
    nextDeparture: 'In 6 Mins',
    duration: '18 Mins',
    frequency: 'Every 15 mins',
    stops: ['Central Station', 'Transit Hub', 'Exchange Square', 'Business Park']
  }
];

export const MOCK_STATIONS: StationData[] = [
  {
    id: 'central',
    name: 'Central Station',
    departures: [
      { route: '42', destination: 'Airport Terminal 2', scheduled: '14:30', expected: '14:30', status: 'ON TIME', platform: 'A1' },
      { route: '101', destination: 'University Campus', scheduled: '14:35', expected: '14:42', status: 'DELAYED', platform: 'B4' },
      { route: '24A', destination: 'Business Park', scheduled: '14:40', expected: '14:40', status: 'ON TIME', platform: 'A3' },
      { route: '7X', destination: 'City Centre', scheduled: '14:45', expected: '--:--', status: 'CANCELLED', platform: 'A1' },
      { route: '88', destination: 'Metro Depot', scheduled: '14:50', expected: '14:51', status: 'ON TIME', platform: 'C2' },
      { route: '12', destination: 'Marina Cove', scheduled: '15:00', expected: '15:05', status: 'DELAYED', platform: 'B1' },
      { route: 'D1', destination: 'Westside Mall', scheduled: '15:10', expected: '15:10', status: 'ON TIME', platform: 'A2' },
      { route: '99', destination: 'North Hill', scheduled: '15:15', expected: '15:15', status: 'ON TIME', platform: 'C1' }
    ]
  },
  {
    id: 'airport',
    name: 'Airport Terminal 2',
    departures: [
      { route: '42', destination: 'Central Station', scheduled: '14:35', expected: '14:35', status: 'ON TIME', platform: 'T2-1' },
      { route: '7X', destination: 'Westside Mall', scheduled: '14:45', expected: '14:55', status: 'DELAYED', platform: 'T2-2' },
      { route: '99', destination: 'City Centre', scheduled: '14:55', expected: '14:55', status: 'ON TIME', platform: 'T2-1' },
      { route: '88', destination: 'Business Park', scheduled: '15:05', expected: '--:--', status: 'CANCELLED', platform: 'T2-3' },
      { route: '42', destination: 'Central Station', scheduled: '15:15', expected: '15:15', status: 'ON TIME', platform: 'T2-1' }
    ]
  },
  {
    id: 'university',
    name: 'University Campus',
    departures: [
      { route: '101', destination: 'Central Station', scheduled: '14:32', expected: '14:32', status: 'ON TIME', platform: 'Bay 1' },
      { route: '101', destination: 'Central Station', scheduled: '14:47', expected: '14:47', status: 'ON TIME', platform: 'Bay 1' },
      { route: '88', destination: 'Metro Depot', scheduled: '14:55', expected: '15:08', status: 'DELAYED', platform: 'Bay 2' },
      { route: '88', destination: 'Business Park', scheduled: '15:05', expected: '15:05', status: 'ON TIME', platform: 'Bay 2' }
    ]
  },
  {
    id: 'westside',
    name: 'Westside Mall',
    departures: [
      { route: '7X', destination: 'City Centre', scheduled: '14:33', expected: '14:33', status: 'ON TIME', platform: 'Gate F' },
      { route: '101', destination: 'University Campus', scheduled: '14:45', expected: '14:45', status: 'ON TIME', platform: 'Gate E' },
      { route: 'D1', destination: 'Central Station', scheduled: '14:55', expected: '15:10', status: 'DELAYED', platform: 'Gate F' },
      { route: '7X', destination: 'Airport Terminal 2', scheduled: '15:10', expected: '--:--', status: 'CANCELLED', platform: 'Gate F' }
    ]
  },
  {
    id: 'business',
    name: 'Business Park',
    departures: [
      { route: '24A', destination: 'Central Station', scheduled: '14:38', expected: '14:38', status: 'ON TIME', platform: 'P1' },
      { route: '88', destination: 'Metro Depot', scheduled: '14:48', expected: '14:50', status: 'ON TIME', platform: 'P2' },
      { route: '24A', destination: 'Central Station', scheduled: '14:58', expected: '14:58', status: 'ON TIME', platform: 'P1' },
      { route: '88', destination: 'Airport Terminal 2', scheduled: '15:12', expected: '15:25', status: 'DELAYED', platform: 'P2' }
    ]
  },
  {
    id: 'transit',
    name: 'Transit Hub',
    departures: [
      { route: '42', destination: 'Airport Terminal 2', scheduled: '14:38', expected: '14:38', status: 'ON TIME', platform: 'Platform 3' },
      { route: '24A', destination: 'Business Park', scheduled: '14:45', expected: '14:45', status: 'ON TIME', platform: 'Platform 1' },
      { route: '88', destination: 'Metro Depot', scheduled: '14:52', expected: '--:--', status: 'CANCELLED', platform: 'Platform 2' },
      { route: 'D1', destination: 'Westside Mall', scheduled: '15:02', expected: '15:02', status: 'ON TIME', platform: 'Platform 4' }
    ]
  }
];

export const MOCK_ALERTS: ServiceAlert[] = [
  {
    id: 'alert-1',
    severity: 'MAJOR',
    routes: ['42', '24A'],
    title: 'Water Main Burst on Bridge Street',
    description: 'A major water main burst near Bridge Street has caused extensive flooding. All buses are being diverted via East Avenue. Muted delays of up to 25 minutes are expected. Emergency maintenance teams are on site.',
    affectedStops: ['Bridge Street', 'Grand Plaza'],
    lastUpdated: '10 Mins Ago'
  },
  {
    id: 'alert-2',
    severity: 'MINOR',
    routes: ['7X'],
    title: 'Airport Highway Roadworks Delay',
    description: 'Temporary lane closures on the Airport Access Road are causing slow-moving traffic during peak hours. Expect minor delays of 5-10 minutes on Route 7X services.',
    affectedStops: ['Industrial Park', 'Airport Terminal 2'],
    lastUpdated: '34 Mins Ago'
  },
  {
    id: 'alert-3',
    severity: 'GOOD',
    routes: ['101'],
    title: 'University Campus Route Restored',
    description: 'The campus development work near the Student Village is now complete. Route 101 has returned to its regular routeing schedule and stop schedules.',
    affectedStops: ['Student Village'],
    lastUpdated: '1 Hour Ago'
  },
  {
    id: 'alert-4',
    severity: 'MAJOR',
    routes: ['88'],
    title: 'Sudden Vehicle Breakdown near North Hill',
    description: 'The scheduled 14:15 departure from North Hill was cancelled due to a mechanical breakdown. A backup bus has been dispatched. High-volume traffic following the incident is delaying subsequent services.',
    affectedStops: ['North Hill', 'North Boulevard'],
    lastUpdated: '5 Mins Ago'
  },
  {
    id: 'alert-5',
    severity: 'MINOR',
    routes: ['D1'],
    title: 'Flea Market Diversion in High Street',
    description: 'The annual High Street community market requires a minor detour route. Affected stops on High Street will be bypassed. Please use the temporary bus stand at Grand Plaza.',
    affectedStops: ['High Street'],
    lastUpdated: '2 Hours Ago'
  },
  {
    id: 'alert-6',
    severity: 'GOOD',
    routes: ['12'],
    title: 'Marina Cove Normal Services Operating',
    description: 'The high-tide alert near Marina Cove has cleared. All Route 12 services have resumed standard timetable adherence and seaside boarding stations.',
    affectedStops: ['South Dock', 'Marina Cove'],
    lastUpdated: '3 Hours Ago'
  },
  {
    id: 'alert-7',
    severity: 'MINOR',
    routes: ['99'],
    title: 'Driver Shortage Service Adjustments',
    description: 'Due to sudden driver availability issues, the late-night timetable for Route 99 will run with spaced intervals of 30 minutes instead of the usual 15 minutes tonight.',
    affectedStops: ['All Stops'],
    lastUpdated: '4 Hours Ago'
  },
  {
    id: 'alert-8',
    severity: 'MAJOR',
    routes: ['88', '101'],
    title: 'Metro Depot Track Construction Noise Detour',
    description: 'Heavy structural repair work in the vicinity of the Metro Depot requires moving boarding gates 500 meters south to the main Station Forecourt.',
    affectedStops: ['Metro Depot', 'Science Park'],
    lastUpdated: '17 Mins Ago'
  }
];

export const MAP_ROUTES: MapRoute[] = [
  {
    id: '42',
    badge: '42',
    name: 'City Express',
    frequency: 'Every 10 mins',
    color: '#FFD600', // Transit Yellow
    stops: [
      { name: 'Central Station', isTerminus: true, x: 100, y: 100 },
      { name: 'Bridge Street', isInterchange: true, x: 220, y: 100 },
      { name: 'Transit Hub', isInterchange: true, x: 380, y: 100 },
      { name: 'East Avenue', x: 500, y: 100 },
      { name: 'Industrial Park', x: 620, y: 100 },
      { name: 'Airport Terminal 2', isTerminus: true, x: 740, y: 100 }
    ]
  },
  {
    id: '7x',
    badge: '7X',
    name: 'Airport Shuttle',
    frequency: 'Every 12 mins',
    color: '#34D399', // Emerald
    stops: [
      { name: 'Westside Mall', isTerminus: true, x: 100, y: 220 },
      { name: 'River Street', x: 220, y: 220 },
      { name: 'Grand Plaza', isInterchange: true, x: 380, y: 220 },
      { name: 'High Street', x: 540, y: 220 },
      { name: 'Airport Terminal 2', isTerminus: true, x: 740, y: 100 } // Merge point
    ]
  },
  {
    id: '101',
    badge: '101',
    name: 'Westside Commuter',
    frequency: 'Every 15 mins',
    color: '#60A5FA', // Blue
    stops: [
      { name: 'University Campus', isTerminus: true, x: 100, y: 340 },
      { name: 'Science Park', x: 220, y: 340 },
      { name: 'Student Village', x: 340, y: 340 },
      { name: 'Bridge Street', isInterchange: true, x: 220, y: 100 }, // Overlap
      { name: 'Central Station', isTerminus: true, x: 100, y: 100 }
    ]
  },
  {
    id: '88',
    badge: '88',
    name: 'University Link',
    frequency: 'Every 8 mins',
    color: '#F472B6', // Pink
    stops: [
      { name: 'Metro Depot', isTerminus: true, x: 100, y: 160 },
      { name: 'North Boulevard', x: 220, y: 160 },
      { name: 'Transit Hub', isInterchange: true, x: 380, y: 100 }, // Overlap
      { name: 'Exchange Square', x: 580, y: 160 },
      { name: 'Business Park', isTerminus: true, x: 740, y: 160 }
    ]
  },
  {
    id: '12',
    badge: '12',
    name: 'Coast Line',
    frequency: 'Every 20 mins',
    color: '#FB923C', // Orange
    stops: [
      { name: 'North Hill', isTerminus: true, x: 220, y: 40 },
      { name: 'High Street', x: 540, y: 220 }, // Overlap
      { name: 'Bridge Street', isInterchange: true, x: 220, y: 100 }, // Overlap
      { name: 'South Dock', x: 460, y: 280 },
      { name: 'Marina Cove', isTerminus: true, x: 740, y: 280 }
    ]
  },
  {
    id: '24a',
    badge: '24A',
    name: 'Business Loop',
    frequency: 'Every 15 mins',
    color: '#A78BFA', // Violet
    stops: [
      { name: 'Central Station', isTerminus: true, x: 100, y: 100 },
      { name: 'Transit Hub', isInterchange: true, x: 380, y: 100 },
      { name: 'Exchange Square', x: 580, y: 160 },
      { name: 'Business Park', isTerminus: true, x: 740, y: 160 }
    ]
  },
  {
    id: 'd1',
    badge: 'D1',
    name: 'Metro Connector',
    frequency: 'Every 10 mins',
    color: '#2DD4BF', // Teal
    stops: [
      { name: 'Westside Mall', isTerminus: true, x: 100, y: 220 },
      { name: 'Grand Plaza', isInterchange: true, x: 380, y: 220 },
      { name: 'Transit Hub', isInterchange: true, x: 380, y: 100 },
      { name: 'Central Station', isTerminus: true, x: 100, y: 100 }
    ]
  },
  {
    id: '99',
    badge: '99',
    name: 'Night Rider',
    frequency: 'Every 15 mins',
    color: '#EEF2F6', // Slate-White
    stops: [
      { name: 'North Hill', isTerminus: true, x: 220, y: 40 },
      { name: 'Central Station', isTerminus: true, x: 100, y: 100 },
      { name: 'Airport Terminal 2', isTerminus: true, x: 740, y: 100 }
    ]
  }
];

export const GLOBAL_TICKER_ITEMS = [
  { route: 'Route 42', dest: 'City Centre → Airport', time: '14:32', status: 'ON TIME' },
  { route: 'Route 7X', dest: 'Westside Mall → Central', time: '14:35', status: 'DELAYED 5m' },
  { route: 'Route 101', dest: 'University → City Centre', time: '14:38', status: 'ON TIME' },
  { route: 'Route 88', dest: 'Metro Depot → Business Park', time: '14:41', status: 'ON TIME' },
  { route: 'Route 24A', dest: 'Central Station → Business Park', time: '14:44', status: 'CANCELLED' },
  { route: 'Route 12', dest: 'North Hill → Marina Cove', time: '14:50', status: 'DELAYED 12m' },
  { route: 'Route D1', dest: 'Westside Mall → Central', time: '14:55', status: 'ON TIME' },
  { route: 'Route 99', dest: 'North Hill → Airport', time: '15:15', status: 'ON TIME' }
];
