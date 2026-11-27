export type VehicleType = "Jeepney" | "Tricycle";
export type ComplaintStatus = "Pending" | "Under Review" | "Resolved" | "Rejected";

export interface Route {
  id: string; type: VehicleType; name: string; origin: string; destination: string;
  km: number; base: number; perKm: number; freeKm: number;
}
export interface ComplaintInput {
  name: string; contact: string; email: string; routeId: string; plate: string;
  type: string; date: string; details: string;
}
export interface Complaint extends ComplaintInput {
  id: string; ticket: string; status: ComplaintStatus; createdAt: string;
}
export type FormErrors = Partial<Record<keyof ComplaintInput | "agree", string>>;
