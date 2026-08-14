export type Role = "rider" | "operator" | "admin";

export type RideStatus = "requested" | "accepted" | "arrived" | "in_progress" | "payment_due" | "completed" | "cancelled";

export type PaymentStatus = "pending" | "processing" | "paid" | "failed";

export type VehicleSessionStatus = "in_custody" | "handover_due" | "overdue" | "closed";

export type User = {
  id: string;
  fullName: string;
  phone: string;
  role: Role;
  university: string;
};

export type CampusLocation = {
  id: string;
  name: string;
  lng: number;
  lat: number;
};

export type Ride = {
  id: string;
  rider: string;
  operator: string;
  pickup: string;
  dropoff: string;
  fare: number;
  status: RideStatus;
  paymentStatus: PaymentStatus;
  moolreRef: string;
  requestedAt: string;
  vehicle: string;
};

export type Payment = {
  id: string;
  rideId: string;
  amount: number;
  phone: string;
  channel: "mtn" | "telecel" | "airteltigo";
  status: PaymentStatus;
  externalRef: string;
  providerRef?: string;
};

export type Operator = {
  id: string;
  name: string;
  phone: string;
  vehicle: string;
  rating: number;
  available: boolean;
};

export type Vehicle = {
  id: string;
  label: string;
  status: "available" | "assigned" | "in_service" | "maintenance";
};

export type VehicleSession = {
  id: string;
  vehicle: string;
  operator: string;
  pickupLocation: string;
  pickupCustodian: string;
  pickedUpAt: string;
  expectedHandoverAt: string;
  lastCheckIn: string;
  nextCheckIn: string;
  handoverTarget: string;
  status: VehicleSessionStatus;
  risk: "normal" | "watch" | "critical";
  events: string[];
};
