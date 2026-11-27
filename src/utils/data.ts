import type { Route, ComplaintStatus } from "../types";

export const ROUTES: Route[] = [
  // --- POBLACION ZONES (Tricycle) ---
  { id: "R1", type: "Tricycle", name: "Bulan Terminal – Zone 1 (Ilawod)", origin: "Bulan Terminal", destination: "Zone 1 (Ilawod)", km: 1.0, base: 15, perKm: 3, freeKm: 1 },
  { id: "R2", type: "Tricycle", name: "Bulan Terminal – Zone 2 (Sabang)", origin: "Bulan Terminal", destination: "Zone 2 (Sabang)", km: 1.2, base: 15, perKm: 3, freeKm: 1 },
  { id: "R3", type: "Tricycle", name: "Bulan Terminal – Zone 3 (Central)", origin: "Bulan Terminal", destination: "Zone 3 (Central)", km: 0.8, base: 15, perKm: 3, freeKm: 1 },
  { id: "R4", type: "Tricycle", name: "Bulan Terminal – Zone 4 (Central Business Dist.)", origin: "Bulan Terminal", destination: "Zone 4 (CBD)", km: 0.5, base: 15, perKm: 3, freeKm: 1 },
  { id: "R5", type: "Tricycle", name: "Bulan Terminal – Zone 5 (Canipaan)", origin: "Bulan Terminal", destination: "Zone 5 (Canipaan)", km: 1.5, base: 15, perKm: 3, freeKm: 1 },
  { id: "R6", type: "Tricycle", name: "Bulan Terminal – Zone 6 (Baybay)", origin: "Bulan Terminal", destination: "Zone 6 (Baybay)", km: 1.8, base: 15, perKm: 3, freeKm: 1 },
  { id: "R7", type: "Tricycle", name: "Bulan Terminal – Zone 7 (Iraya)", origin: "Bulan Terminal", destination: "Zone 7 (Iraya)", km: 1.5, base: 15, perKm: 3, freeKm: 1 },
  { id: "R8", type: "Tricycle", name: "Bulan Terminal – Zone 8 (Loyo)", origin: "Bulan Terminal", destination: "Zone 8 (Loyo)", km: 2.0, base: 15, perKm: 3, freeKm: 1 },

  // --- KALAPIT NA MGA BARANGAY (Tricycle) ---
  { id: "R9", type: "Tricycle", name: "Bulan Terminal – A. Bonifacio (Tinurilan)", origin: "Bulan Terminal", destination: "A. Bonifacio", km: 3.5, base: 15, perKm: 3, freeKm: 1 },
  { id: "R10", type: "Tricycle", name: "Bulan Terminal – Abad Santos (Kambal)", origin: "Bulan Terminal", destination: "Abad Santos", km: 4.0, base: 15, perKm: 3, freeKm: 1 },
  { id: "R11", type: "Tricycle", name: "Bulan Terminal – Aguinaldo (Lipata Dako)", origin: "Bulan Terminal", destination: "Aguinaldo", km: 5.5, base: 15, perKm: 3, freeKm: 1 },
  { id: "R12", type: "Tricycle", name: "Bulan Terminal – Antipolo", origin: "Bulan Terminal", destination: "Antipolo", km: 3.0, base: 15, perKm: 3, freeKm: 1 },
  { id: "R13", type: "Tricycle", name: "Bulan Terminal – Benigno S. Aquino (Imelda)", origin: "Bulan Terminal", destination: "Benigno S. Aquino", km: 3.8, base: 15, perKm: 3, freeKm: 1 },
  { id: "R14", type: "Tricycle", name: "Bulan Terminal – Bical", origin: "Bulan Terminal", destination: "Bical", km: 4.2, base: 15, perKm: 3, freeKm: 1 },
  { id: "R15", type: "Tricycle", name: "Bulan Terminal – Beguin", origin: "Bulan Terminal", destination: "Beguin", km: 5.0, base: 15, perKm: 3, freeKm: 1 },
  { id: "R16", type: "Tricycle", name: "Bulan Terminal – Bonga", origin: "Bulan Terminal", destination: "Bonga", km: 4.5, base: 15, perKm: 3, freeKm: 1 },
  { id: "R17", type: "Tricycle", name: "Bulan Terminal – Cadandanan", origin: "Bulan Terminal", destination: "Cadandanan", km: 6.0, base: 15, perKm: 3, freeKm: 1 },
  { id: "R18", type: "Tricycle", name: "Bulan Terminal – Calomagon", origin: "Bulan Terminal", destination: "Calomagon", km: 5.8, base: 15, perKm: 3, freeKm: 1 },
  { id: "R19", type: "Tricycle", name: "Bulan Terminal – Calpi", origin: "Bulan Terminal", destination: "Calpi", km: 4.0, base: 15, perKm: 3, freeKm: 1 },
  { id: "R20", type: "Tricycle", name: "Bulan Terminal – Cocok-Cabitan", origin: "Bulan Terminal", destination: "Cocok-Cabitan", km: 6.5, base: 15, perKm: 3, freeKm: 1 },
  { id: "R21", type: "Tricycle", name: "Bulan Terminal – Daganas", origin: "Bulan Terminal", destination: "Daganas", km: 4.8, base: 15, perKm: 3, freeKm: 1 },
  { id: "R22", type: "Tricycle", name: "Bulan Terminal – Danao", origin: "Bulan Terminal", destination: "Danao", km: 5.2, base: 15, perKm: 3, freeKm: 1 },
  { id: "R23", type: "Tricycle", name: "Bulan Terminal – Dolos", origin: "Bulan Terminal", destination: "Dolos", km: 6.0, base: 15, perKm: 3, freeKm: 1 },
  { id: "R24", type: "Tricycle", name: "Bulan Terminal – E. Quirino (Pinangomhan)", origin: "Bulan Terminal", destination: "E. Quirino", km: 5.5, base: 15, perKm: 3, freeKm: 1 },
  { id: "R25", type: "Tricycle", name: "Bulan Terminal – G. Del Pilar (Tanga)", origin: "Bulan Terminal", destination: "G. Del Pilar", km: 4.5, base: 15, perKm: 3, freeKm: 1 },
  { id: "R26", type: "Tricycle", name: "Bulan Terminal – Inararan", origin: "Bulan Terminal", destination: "Inararan", km: 3.2, base: 15, perKm: 3, freeKm: 1 },
  { id: "R27", type: "Tricycle", name: "Bulan Terminal – J. Gerona (Biton)", origin: "Bulan Terminal", destination: "J. Gerona", km: 6.2, base: 15, perKm: 3, freeKm: 1 },
  { id: "R28", type: "Tricycle", name: "Bulan Terminal – J.P. Laurel (Pon-od)", origin: "Bulan Terminal", destination: "J.P. Laurel", km: 5.0, base: 15, perKm: 3, freeKm: 1 },
  { id: "R29", type: "Tricycle", name: "Bulan Terminal – Jamorawon", origin: "Bulan Terminal", destination: "Jamorawon", km: 4.2, base: 15, perKm: 3, freeKm: 1 },
  { id: "R30", type: "Tricycle", name: "Bulan Terminal – Lajong", origin: "Bulan Terminal", destination: "Lajong", km: 2.8, base: 15, perKm: 3, freeKm: 1 },
  { id: "R31", type: "Tricycle", name: "Bulan Terminal – Libertad (Calle Putol)", origin: "Bulan Terminal", destination: "Libertad", km: 2.2, base: 15, perKm: 3, freeKm: 1 },
  { id: "R32", type: "Tricycle", name: "Bulan Terminal – M. Roxas (Busay)", origin: "Bulan Terminal", destination: "M. Roxas", km: 5.8, base: 15, perKm: 3, freeKm: 1 },
  { id: "R33", type: "Tricycle", name: "Bulan Terminal – Magsaysay (Bongog)", origin: "Bulan Terminal", destination: "Magsaysay", km: 4.6, base: 15, perKm: 3, freeKm: 1 },
  { id: "R34", type: "Tricycle", name: "Bulan Terminal – Managanaga", origin: "Bulan Terminal", destination: "Managanaga", km: 6.0, base: 15, perKm: 3, freeKm: 1 },
  { id: "R35", type: "Tricycle", name: "Bulan Terminal – Marinab", origin: "Bulan Terminal", destination: "Marinab", km: 5.0, base: 15, perKm: 3, freeKm: 1 },
  { id: "R36", type: "Tricycle", name: "Bulan Terminal – Montecalvario", origin: "Bulan Terminal", destination: "Montecalvario", km: 4.0, base: 15, perKm: 3, freeKm: 1 },
  { id: "R37", type: "Tricycle", name: "Bulan Terminal – N. Roque (Calayugan)", origin: "Bulan Terminal", destination: "N. Roque", km: 3.5, base: 15, perKm: 3, freeKm: 1 },
  { id: "R38", type: "Tricycle", name: "Bulan Terminal – Namo", origin: "Bulan Terminal", destination: "Namo", km: 4.8, base: 15, perKm: 3, freeKm: 1 },
  { id: "R39", type: "Tricycle", name: "Bulan Terminal – Nasuje", origin: "Bulan Terminal", destination: "Nasuje", km: 6.5, base: 15, perKm: 3, freeKm: 1 },
  { id: "R40", type: "Tricycle", name: "Bulan Terminal – Obrero", origin: "Bulan Terminal", destination: "Obrero", km: 2.0, base: 15, perKm: 3, freeKm: 1 },
  { id: "R41", type: "Tricycle", name: "Bulan Terminal – Osmeña (Lipata Saday)", origin: "Bulan Terminal", destination: "Osmeña", km: 5.0, base: 15, perKm: 3, freeKm: 1 },
  { id: "R42", type: "Tricycle", name: "Bulan Terminal – Padre Diaz", origin: "Bulan Terminal", destination: "Padre Diaz", km: 3.8, base: 15, perKm: 3, freeKm: 1 },
  { id: "R43", type: "Tricycle", name: "Bulan Terminal – Palale", origin: "Bulan Terminal", destination: "Palale", km: 6.2, base: 15, perKm: 3, freeKm: 1 },
  { id: "R44", type: "Tricycle", name: "Bulan Terminal – Quezon (Cabarawan)", origin: "Bulan Terminal", destination: "Quezon", km: 5.4, base: 15, perKm: 3, freeKm: 1 },
  { id: "R45", type: "Tricycle", name: "Bulan Terminal – Recto", origin: "Bulan Terminal", destination: "Recto", km: 4.5, base: 15, perKm: 3, freeKm: 1 },
  { id: "R46", type: "Tricycle", name: "Bulan Terminal – Sagrada", origin: "Bulan Terminal", destination: "Sagrada", km: 4.2, base: 15, perKm: 3, freeKm: 1 },
  { id: "R47", type: "Tricycle", name: "Bulan Terminal – San Francisco (Polot)", origin: "Bulan Terminal", destination: "San Francisco", km: 3.5, base: 15, perKm: 3, freeKm: 1 },
  { id: "R48", type: "Tricycle", name: "Bulan Terminal – San Isidro (Cabugaan)", origin: "Bulan Terminal", destination: "San Isidro", km: 5.0, base: 15, perKm: 3, freeKm: 1 },
  { id: "R49", type: "Tricycle", name: "Bulan Terminal – San Juan Bag-o", origin: "Bulan Terminal", destination: "San Juan Bag-o", km: 4.0, base: 15, perKm: 3, freeKm: 1 },
  { id: "R50", type: "Tricycle", name: "Bulan Terminal – San Juan Daan", origin: "Bulan Terminal", destination: "San Juan Daan", km: 4.5, base: 15, perKm: 3, freeKm: 1 },
  { id: "R51", type: "Tricycle", name: "Bulan Terminal – San Rafael (Togbongon)", origin: "Bulan Terminal", destination: "San Rafael", km: 5.8, base: 15, perKm: 3, freeKm: 1 },
  { id: "R52", type: "Tricycle", name: "Bulan Terminal – San Ramon", origin: "Bulan Terminal", destination: "San Ramon", km: 6.0, base: 15, perKm: 3, freeKm: 1 },
  { id: "R53", type: "Tricycle", name: "Bulan Terminal – San Vicente", origin: "Bulan Terminal", destination: "San Vicente", km: 2.5, base: 15, perKm: 3, freeKm: 1 },
  { id: "R54", type: "Tricycle", name: "Bulan Terminal – Santa Remedios", origin: "Bulan Terminal", destination: "Santa Remedios", km: 4.8, base: 15, perKm: 3, freeKm: 1 },
  { id: "R55", type: "Tricycle", name: "Bulan Terminal – Santa Teresita (Trece)", origin: "Bulan Terminal", destination: "Santa Teresita", km: 5.5, base: 15, perKm: 3, freeKm: 1 },
  { id: "R56", type: "Tricycle", name: "Bulan Terminal – Sigad", origin: "Bulan Terminal", destination: "Sigad", km: 6.2, base: 15, perKm: 3, freeKm: 1 },
  { id: "R57", type: "Tricycle", name: "Bulan Terminal – Taromata", origin: "Bulan Terminal", destination: "Taromata", km: 5.2, base: 15, perKm: 3, freeKm: 1 },

  // --- UPLAND & HIGHWAY BARANGAYS (Jeepney / Multicab) ---
  { id: "R58", type: "Jeepney", name: "Bulan Terminal – Gate", origin: "Bulan Terminal", destination: "Gate", km: 9.5, base: 13, perKm: 1.8, freeKm: 4 },
  { id: "R59", type: "Jeepney", name: "Bulan Terminal – Fabrica", origin: "Bulan Terminal", destination: "Fabrica", km: 8.0, base: 13, perKm: 1.8, freeKm: 4 },
  { id: "R60", type: "Jeepney", name: "Bulan Terminal – Otavi", origin: "Bulan Terminal", destination: "Otavi", km: 7.5, base: 13, perKm: 1.8, freeKm: 4 },
  { id: "R61", type: "Jeepney", name: "Bulan Terminal – Somagongsong", origin: "Bulan Terminal", destination: "Somagongsong", km: 11.0, base: 13, perKm: 1.8, freeKm: 4 },
  { id: "R62", type: "Jeepney", name: "Bulan Terminal – R. Gerona", origin: "Bulan Terminal", destination: "R. Gerona", km: 13.5, base: 13, perKm: 1.8, freeKm: 4 },
  { id: "R63", type: "Jeepney", name: "Bulan Terminal – Butag", origin: "Bulan Terminal", destination: "Butag", km: 18.0, base: 13, perKm: 1.8, freeKm: 4 },
];

export const DISCOUNT_RATE = 0.2;
export const COMPLAINT_TYPES = [
  "Overcharging",
  "Refusal to convey",
  "Reckless driving",
  "Rude driver",
  "Unsafe vehicle",
  "Other"
];
export const STATUSES: ComplaintStatus[] = ["Pending", "Under Review", "Resolved", "Rejected"];

export const routeById = (id: string) => ROUTES.find((r) => r.id === id);
export const peso = (n: number) => "₱" + n.toFixed(2);

export function computeFare(route: Route, km: number, discounted = false): number {
  const extra = Math.max(0, Math.ceil(km - route.freeKm));
  let fare = route.base + extra * route.perKm;
  if (discounted) fare *= 1 - DISCOUNT_RATE;
  return Math.round(fare * 4) / 4;
}
