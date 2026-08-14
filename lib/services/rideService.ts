import type { PaymentStatus, Ride, RideStatus } from "../types";

export function calculateCampusFare(pickup: string, dropoff: string, locations: string[]) {
  if (pickup === dropoff) return 0;
  return Math.abs(locations.indexOf(pickup) - locations.indexOf(dropoff)) > 3 ? 4 : 3;
}

export function createRideRequest(input: {
  riderName: string;
  pickup: string;
  dropoff: string;
  fare: number;
  requestedAt?: string;
}): Ride {
  return {
    id: `RID-${Math.floor(95000 + Math.random() * 400)}-DM`,
    rider: input.riderName,
    operator: "Ama Boateng",
    pickup: input.pickup,
    dropoff: input.dropoff,
    fare: input.fare,
    status: "requested",
    paymentStatus: "pending",
    moolreRef: `MLR-${crypto.randomUUID().slice(0, 8)}`,
    requestedAt: input.requestedAt ?? new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    vehicle: "CR-EV 018"
  };
}

export function updateRide(ride: Ride, changes: Partial<Ride>): Ride {
  return { ...ride, ...changes };
}

export function setRideStatus(ride: Ride, status: RideStatus): Ride {
  return updateRide(ride, { status });
}

export function setRidePaymentStatus(ride: Ride, paymentStatus: PaymentStatus): Ride {
  return updateRide(ride, { paymentStatus });
}

export function cancelRide(ride: Ride): Ride {
  return setRideStatus(ride, "cancelled");
}

export function acceptRide(ride: Ride): Ride {
  return setRideStatus(ride, "accepted");
}

export function startRide(ride: Ride): Ride {
  return setRideStatus(ride, "in_progress");
}

export function endRide(ride: Ride): Ride {
  return setRideStatus(ride, "payment_due");
}

export function completeRide(ride: Ride): Ride {
  return updateRide(ride, { paymentStatus: "paid", status: "completed" });
}
