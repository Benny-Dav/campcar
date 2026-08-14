import type { VehicleSession } from "../types";

function timeLabel() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function recordOperatorCheckIn(session: VehicleSession): VehicleSession {
  const timestamp = timeLabel();
  return {
    ...session,
    lastCheckIn: timestamp,
    nextCheckIn: "15 mins",
    risk: "normal",
    events: [`${timestamp} · ${session.operator} submitted custody check-in`, ...session.events]
  };
}

export function requestVehicleHandover(session: VehicleSession, target: string): VehicleSession {
  const timestamp = timeLabel();
  return {
    ...session,
    handoverTarget: target,
    status: "handover_due",
    risk: "watch",
    events: [`${timestamp} · Handover requested to ${target}`, ...session.events]
  };
}

export function completeVehicleHandover(session: VehicleSession, receiver: string, location: string): VehicleSession {
  const timestamp = timeLabel();
  return {
    ...session,
    pickupLocation: location,
    handoverTarget: receiver,
    status: "closed",
    risk: "normal",
    events: [`${timestamp} · ${receiver} accepted ${session.vehicle} at ${location}`, ...session.events]
  };
}

export function markVehicleSessionOverdue(session: VehicleSession): VehicleSession {
  const timestamp = timeLabel();
  return {
    ...session,
    status: "overdue",
    risk: "critical",
    events: [`${timestamp} · Missed handover/check-in alert raised`, ...session.events]
  };
}
