import type { CampusLocation, Operator, Ride, User, Vehicle, VehicleSession } from "../types";

export const mockUsers: User[] = [
  {
    id: "USR-RIDER-001",
    fullName: "Nana Mensah",
    phone: "233595742231",
    role: "rider",
    university: "University of Ghana"
  },
  {
    id: "USR-OP-001",
    fullName: "Ama Boateng",
    phone: "233241112222",
    role: "operator",
    university: "University of Ghana"
  },
  {
    id: "USR-ADMIN-001",
    fullName: "CampusRide Admin",
    phone: "233200000000",
    role: "admin",
    university: "University of Ghana"
  }
];

export const mockCampusLocations: CampusLocation[] = [
  { id: "LOC-JEAN-NELSON", name: "Jean Nelson Hall", lng: -0.1963, lat: 5.6535 },
  { id: "LOC-BALME", name: "Balme Library", lng: -0.1879, lat: 5.6505 },
  { id: "LOC-ENG-HALL-B", name: "Engineering Hall B", lng: -0.1856, lat: 5.6517 },
  { id: "LOC-BUSINESS", name: "Business School", lng: -0.1816, lat: 5.6482 },
  { id: "LOC-NIGHT-MARKET", name: "Night Market", lng: -0.1919, lat: 5.6469 },
  { id: "LOC-COMMONWEALTH", name: "Commonwealth Hall", lng: -0.1934, lat: 5.6494 },
  { id: "LOC-MAIN-GATE", name: "Main Gate", lng: -0.1851, lat: 5.6417 },
  { id: "LOC-SPORTS", name: "Sports Complex", lng: -0.1991, lat: 5.6474 }
];

export const mockNearbyVehicles = [
  { lng: -0.1938, lat: 5.6511 },
  { lng: -0.1888, lat: 5.6464 },
  { lng: -0.1819, lat: 5.6514 }
];

export const mockOperators: Operator[] = [
  {
    id: "OP-AMA",
    name: "Ama Boateng",
    phone: "233241112222",
    vehicle: "CR-EV 018",
    rating: 4.9,
    available: true
  },
  {
    id: "OP-KOFI",
    name: "Kofi Mensah",
    phone: "233244443333",
    vehicle: "CR-EV 014",
    rating: 4.8,
    available: true
  }
];

export const mockVehicles: Vehicle[] = [
  { id: "CR-EV-018", label: "CR-EV 018", status: "available" },
  { id: "CR-EV-014", label: "CR-EV 014", status: "in_service" },
  { id: "CR-EV-009", label: "CR-EV 009", status: "available" }
];

export const mockRides: Ride[] = [
  {
    id: "RID-94821-XP",
    rider: "Nana Mensah",
    operator: "Ama Boateng",
    pickup: "Engineering Hall B",
    dropoff: "Balme Library",
    fare: 24.5,
    status: "accepted",
    paymentStatus: "paid",
    moolreRef: "MLR-31772290",
    requestedAt: "10:42",
    vehicle: "CR-EV 014"
  },
  {
    id: "RID-94820-KA",
    rider: "Kwame Addo",
    operator: "Alex Rivera",
    pickup: "Commonwealth Hall",
    dropoff: "Night Market",
    fare: 15,
    status: "completed",
    paymentStatus: "paid",
    moolreRef: "MLR-f25fc80e",
    requestedAt: "09:15",
    vehicle: "CR-EV 009"
  },
  {
    id: "RID-94819-BA",
    rider: "Baaba Osei",
    operator: "Kojo Owusu",
    pickup: "Main Gate",
    dropoff: "Business School",
    fare: 32.5,
    status: "in_progress",
    paymentStatus: "processing",
    moolreRef: "MLR-7b91aa20",
    requestedAt: "10:58",
    vehicle: "CR-EV 021"
  }
];

export const mockVehicleSession: VehicleSession = {
  id: "VHL-1024",
  vehicle: "CR-EV 014",
  operator: "Kofi Mensah",
  pickupLocation: "CampusRide Checkpoint",
  pickupCustodian: "Checkpoint custodian",
  pickedUpAt: "10:00",
  expectedHandoverAt: "12:00",
  lastCheckIn: "11:45",
  nextCheckIn: "12:00",
  handoverTarget: "Checkpoint custodian",
  status: "in_custody",
  risk: "normal",
  events: [
    "10:00 · Checkpoint custodian released CR-EV 014 to Kofi at CampusRide Checkpoint",
    "10:15 · Kofi completed first custody check-in",
    "11:45 · Latest operator check-in received"
  ]
};
