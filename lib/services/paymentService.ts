import type { Payment } from "../types";

export function requestMobileMoneyPayment(input: {
  rideId: string;
  amount: number;
  phone: string;
  channel?: Payment["channel"];
}): Payment {
  return {
    id: `PAY-${crypto.randomUUID().slice(0, 8)}`,
    rideId: input.rideId,
    amount: input.amount,
    phone: input.phone,
    channel: input.channel ?? "mtn",
    status: "processing",
    externalRef: `CR-${input.rideId}`
  };
}

export function confirmPayment(payment: Payment): Payment {
  return {
    ...payment,
    status: "paid",
    providerRef: `MLR-${crypto.randomUUID().slice(0, 8)}`
  };
}
