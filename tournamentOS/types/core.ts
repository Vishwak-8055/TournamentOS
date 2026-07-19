// ============================================================================
// CORE TYPES - TournamentOS Autonomous Intelligence Platform
// ============================================================================

export interface WorldModel {
  id: string;
  tournament: Tournament;
  stadiums: Stadium[];
  entities: Entity[];
  events: Event[];
  relationships: Relationship[];
  timestamp: number;
  confidence: number;
}

export interface Tournament {
  id: string;
  name: string;
  type: 'olympics' | 'world-cup' | 'ipl' | 'f1' | 'nba' | 'nfl' | 'wimbledon' | 'esports' | 'custom';
  startDate: number;
  endDate: number;
  location: GeoLocation;
  stadiums: string[];
  participants: number;
  spectators: number;
  budget: number;
  status: 'planning' | 'active' | 'completed';
  metadata: Record<string, any>;
}

export interface Stadium {
  id: string;
  name: string;
  capacity: number;
  location: GeoLocation;
  events: string[];
  infrastructure: Infrastructure;
  security: SecurityProfile;
  connectivity: NetworkProfile;
  realTimeData: RealTimeStadiumData;
  digitalTwin: DigitalTwin;
}

export interface Infrastructure {
  sections: Section[];
  entrances: Entrance[];
  exits: Exit[];
  facilities: Facility[];
  parkingLots: ParkingLot[];
  transportationNodes: TransportationNode[];
  utilities: Utility[];
  emergency: EmergencyFacility[];
}

export interface Section {
  id: string;
  name: string;
  capacity: number;
  occupancy: number;
  type: 'seating' | 'vip' | 'press' | 'hospitality' | 'staff';
  location: GeoLocation;
}

export interface Entrance {
  id: string;
  name: string;
  location: GeoLocation;
  capacity: number;
  currentFlow: number;
  queueLength: number;
  estimatedWaitTime: number;
}

export interface Exit {
  id: string;
  name: string;
  location: GeoLocation;
  capacity: number;
  currentFlow: number;
  evacuationTime: number;
}

export interface Facility {
  id: string;
  type: 'medical' | 'food' | 'restroom' | 'merchandise' | 'tech' | 'broadcast';
  location: GeoLocation;
  capacity: number;
  occupancy: number;
  status: 'operational' | 'overloaded' | 'maintenance' | 'closed';
}

export interface ParkingLot {
  id: string;
  name: string;
  location: GeoLocation;
  totalSpaces: number;
  occupiedSpaces: number;
  availableSpaces: number;
  price: number;
  zones: ParkingZone[];
}

export interface ParkingZone {
  id: string;
  name: string;
  spaces: number;
  occupied: number;
  distance: number;
}

export interface TransportationNode {
  id: string;
  type: 'metro' | 'bus' | 'taxi' | 'shuttle' | 'parking';
  location: GeoLocation;
  capacity: number;
  occupancy: number;
  routes: Route[];
}

export interface Route {
  id: string;
  from: string;
  to: string;
  distance: number;
  estimatedTime: number;
  currentDelay: number;
  occupancy: number;
}

export interface Utility {
  id: string;
  type: 'power' | 'water' | 'gas' | 'internet' | 'broadcast-network';
  status: 'operational' | 'degraded' | 'critical' | 'offline';
  capacity: number;
  usage: number;
  redundancy: string[];
}

export interface EmergencyFacility {
  id: string;
  type: 'medical-center' | 'police-station' | 'fire-station' | 'evacuation-point';
  location: GeoLocation;
  capacity: number;
  occupancy: number;
  responseTime: number;
  equipment: string[];
  personnel: number;
}

export interface SecurityProfile {
  threatLevel: 'low' | 'medium' | 'high' | 'critical';
  cctv: CCTVNetwork;
  access: AccessControlSystem;
  personnel: SecurityPersonnel[];
  perimeter: PerimeterSecurity;
  incidents: SecurityIncident[];
}

export interface CCTVNetwork {
  cameras: Camera[];
  coverage: number;
  aiMonitoring: boolean;
  recordingStorage: number;
  resolution: string;
}

export interface Camera {
  id: string;
  location: GeoLocation;
  angle: number;
  status: 'operational' | 'offline' | 'maintenance';
  aiEnabled: boolean;
  detections: Detection[];
}

export interface Detection {
  id: string;
  type: 'person' | 'crowd' | 'item' | 'incident' | 'anomaly';
  confidence: number;
  timestamp: number;
  location: GeoLocation;
  metadata: Record<string, any>;
}

export interface AccessControlSystem {
  entrances: AccessPoint[];
  capacity: number;
  occupancy: number;
  blacklist: string[];
  badges: Badge[];
}

export interface AccessPoint {
  id: string;
  name: string;
  type: 'entrance' | 'vip' | 'staff' | 'media';
  location: GeoLocation;
  authorizedZones: string[];
  tpm: number;
}

export interface Badge {
  id: string;
  holder: string;
  type: 'spectator' | 'vip' | 'staff' | 'volunteer' | 'media' | 'security';
  zone: string;
  expiresAt: number;
  status: 'active' | 'revoked' | 'suspended';
}

export interface SecurityPersonnel {
  id: string;
  name: string;
  role: string;
  zone: string;
  status: 'on-duty' | 'off-duty' | 'break';
  lastLocation: GeoLocation;
  equipment: string[];
}

export interface PerimeterSecurity {
  barriers: Barrier[];
  monitoring: string[];
  patrols: Patrol[];
  drones: Drone[];
}

export interface Barrier {
  id: string;
  type: 'fence' | 'wall' | 'bollard' | 'gate';
  location: GeoLocation;
  status: 'intact' | 'damaged' | 'compromised';
  height: number;
}

export interface Patrol {
  id: string;
  team: string[];
  zone: string;
  pattern: string;
  frequency: number;
  lastLocation: GeoLocation;
  status: 'active' | 'inactive';
}

export interface Drone {
  id: string;
  type: 'surveillance' | 'delivery' | 'communication';
  status: 'available' | 'deployed' | 'charging';
  location: GeoLocation;
  battery: number;
  payload: string[];
  mission?: Mission;
}

export interface Mission {
  id: string;
  type: string;
  startTime: number;
  endTime?: number;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'planned' | 'active' | 'completed' | 'failed';
}

export interface SecurityIncident {
  id: string;
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: GeoLocation;
  timestamp: number;
  description: string;
  resolved: boolean;
  responseTime: number;
}

export interface NetworkProfile {
  bandwidth: number;
  latency: number;
  coverage: number;
  devices: ConnectedDevice[];
  services: NetworkService[];
}

export interface ConnectedDevice {
  id: string;
  type: string;
  status: 'online' | 'offline' | 'degraded';
  location: GeoLocation;
  bandwidth: number;
  signalStrength: number;
}

export interface NetworkService {
  id: string;
  name: string;
  status: 'healthy' | 'degraded' | 'critical' | 'offline';
  uptime: number;
  responseTime: number;
  users: number;
}

export interface RealTimeStadiumData {
  occupancy: number;
  temperature: number;
  humidity: number;
  airQuality: AirQuality;
  noise: number;
  crowd: CrowdMetrics;
  events: LiveEvent[];
  alerts: Alert[];
}

export interface AirQuality {
  pm25: number;
  pm10: number;
  co2: number;
  status: 'good' | 'moderate' | 'unhealthy';
}

export interface CrowdMetrics {
  density: number;
  flow: number;
  mood: string;
  riskLevel: 'low' | 'medium' | 'high';
  prediction: CrowdPrediction;
}

export interface CrowdPrediction {
  nextHourOccupancy: number;
  riskAreas: string[];
  evacuationTime: number;
  recommendations: string[];
}

export interface LiveEvent {
  id: string;
  type: string;
  timestamp: number;
  location: GeoLocation;
  severity: number;
  resolved: boolean;
}

export interface Alert {
  id: string;
  type: string;
  severity: 'info' | 'warning' | 'critical';
  message: string;
  timestamp: number;
  acknowledged: boolean;
  action?: string;
}

export interface DigitalTwin {
  id: string;
  modelUrl: string;
  lastUpdated: number;
  realTimeSync: boolean;
  accuracy: number;
  visualElements: VisualElement[];
}

export interface VisualElement {
  id: string;
  type: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  data: Record<string, any>;
}

export interface GeoLocation {
  latitude: number;
  longitude: number;
  altitude?: number;
  accuracy?: number;
}

export interface Entity {
  id: string;
  type: 'player' | 'staff' | 'volunteer' | 'spectator' | 'vehicle' | 'equipment' | 'sensor';
  name: string;
  location: GeoLocation;
  status: string;
  metadata: Record<string, any>;
}

export interface Event {
  id: string;
  type: string;
  timestamp: number;
  location: GeoLocation;
  entities: string[];
  properties: Record<string, any>;
  prediction: EventPrediction;
}

export interface EventPrediction {
  probability: number;
  nextEvent?: string;
  timeToNext: number;
  impact: number;
}

export interface Relationship {
  id: string;
  from: string;
  to: string;
  type: string;
  strength: number;
  metadata: Record<string, any>;
}

export interface AIDecision {
  id: string;
  type: string;
  timestamp: number;
  reasoning: string;
  confidence: number;
  recommendedAction: string;
  simulatedOutcomes: SimulationResult[];
  status: 'proposed' | 'approved' | 'executed' | 'rejected';
  executedBy?: string;
  executedAt?: number;
}

export interface SimulationResult {
  scenario: string;
  probability: number;
  impact: number;
  recommendation: string;
}

export interface StreamEvent {
  id: string;
  type: string;
  timestamp: number;
  source: string;
  payload: Record<string, any>;
  processed: boolean;
}

export interface AnalyticsData {
  id: string;
  metric: string;
  value: number;
  timestamp: number;
  dimensions: Record<string, any>;
  trend: number;
}

export interface KnowledgeGraph {
  nodes: KGNode[];
  edges: KGEdge[];
  metadata: Record<string, any>;
}

export interface KGNode {
  id: string;
  type: string;
  label: string;
  properties: Record<string, any>;
}

export interface KGEdge {
  id: string;
  from: string;
  to: string;
  type: string;
  weight: number;
}

export interface DecisionGraph {
  id: string;
  root: DecisionNode;
  timestamp: number;
  context: Record<string, any>;
}

export interface DecisionNode {
  id: string;
  question: string;
  options: DecisionOption[];
  selectedOption?: string;
  reasoning: string;
}

export interface DecisionOption {
  id: string;
  action: string;
  probability: number;
  impact: number;
  risks: string[];
  children: DecisionNode[];
}

export interface Module {
  id: string;
  name: string;
  description: string;
  version: string;
  status: 'active' | 'inactive' | 'error';
  dependencies: string[];
  apis: APIEndpoint[];
  events: EventDefinition[];
  config: ModuleConfig;
}

export interface APIEndpoint {
  path: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  description: string;
  auth: boolean;
  rateLimit: number;
}

export interface EventDefinition {
  name: string;
  schema: Record<string, any>;
  description: string;
}

export interface ModuleConfig {
  enabled: boolean;
  priority: number;
  timeout: number;
  retries: number;
  metadata: Record<string, any>;
}
