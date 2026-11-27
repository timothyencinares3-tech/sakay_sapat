import type { Route, ComplaintStatus } from "../types";

export const ROUTES: Route[] = [
  { id: "R1", type: "Jeepney", name: "Poblacion – Public Market", origin: "Poblacion", destination: "Public Market", km: 4, base: 13, perKm: 1.8, freeKm: 4 },
  { id: "R2", type: "Jeepney", name: "Public Market – Brgy. San Jose", origin: "Public Market", destination: "San Jose", km: 9, base: 13, perKm: 1.8, freeKm: 4 },
  { id: "R3", type: "Jeepney", name: "Terminal – Provincial Capitol", origin: "Terminal", destination: "Capitol", km: 12, base: 13, perKm: 1.8, freeKm: 4 },
  { id: "R4", type: "Tricycle", name: "Poblacion – Brgy. Malinis", origin: "Poblacion", destination: "Malinis", km: 3, base: 15, perKm: 3, freeKm: 1 },
  { id: "R5", type: "Tricycle", name: "Public Market – Brgy. Bagong Silang", origin: "Public Market", destination: "Bagong Silang", km: 5, base: 15, perKm: 3, freeKm: 1 },
  { id: "R6", type: "Tricycle", name: "Terminal – Hospital", origin: "Terminal", destination: "District Hospital", km: 2, base: 15, perKm: 3, freeKm: 1 },
];
export const DISCOUNT_RATE = 0.2;
export const COMPLAINT_TYPES = ["Overcharging", "Refusal to convey", "Reckless driving", "Rude driver", "Unsafe vehicle", "Other"];
export const STATUSES: ComplaintStatus[] = ["Pending", "Under Review", "Resolved", "Rejected"];

export const routeById = (id: string) => ROUTES.find((r) => r.id === id);
export const peso = (n: number) => "₱" + n.toFixed(2);
export function computeFare(route: Route, km: number, discounted = false): number {
  const extra = Math.max(0, Math.ceil(km - route.freeKm));
  let fare = route.base + extra * route.perKm;
  if (discounted) fare *= 1 - DISCOUNT_RATE;
  return Math.round(fare * 4) / 4;
}
