import {
  addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, updateDoc, where, limit,
} from "firebase/firestore";
import { db } from "./config";
import type { Complaint, ComplaintInput, ComplaintStatus } from "../types";

const COLLECTION = "complaints";
const LOCAL_KEY = "fareguide_complaints_v2";

// Fallback: if .env has no Firebase keys, data is kept in localStorage so the app still runs.
const local = {
  read(): Complaint[] { try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]"); } catch { return []; } },
  write(list: Complaint[]) { localStorage.setItem(LOCAL_KEY, JSON.stringify(list)); },
};

const makeTicket = () => "TC-" + Date.now().toString().slice(-6);

// CREATE
export async function createComplaint(input: ComplaintInput): Promise<Complaint> {
  const data = { ...input, plate: input.plate.toUpperCase(), ticket: makeTicket(), status: "Pending" as ComplaintStatus, createdAt: new Date().toISOString() };
  if (db) {
    const ref = await addDoc(collection(db, COLLECTION), data);
    return { id: ref.id, ...data };
  }
  const item = { id: crypto.randomUUID(), ...data };
  local.write([...local.read(), item]);
  return item;
}

// READ (all)
export async function getComplaints(): Promise<Complaint[]> {
  if (db) {
    const snap = await getDocs(query(collection(db, COLLECTION), orderBy("createdAt", "desc")));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Complaint, "id">) }));
  }
  return local.read().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

// READ (one by ticket)
export async function getComplaintByTicket(ticket: string): Promise<Complaint | null> {
  const t = ticket.trim().toUpperCase();
  if (db) {
    const snap = await getDocs(query(collection(db, COLLECTION), where("ticket", "==", t), limit(1)));
    const d = snap.docs[0];
    return d ? { id: d.id, ...(d.data() as Omit<Complaint, "id">) } : null;
  }
  return local.read().find((c) => c.ticket === t) ?? null;
}

// UPDATE
export async function updateComplaintStatus(id: string, status: ComplaintStatus): Promise<void> {
  if (db) return updateDoc(doc(db, COLLECTION, id), { status });
  local.write(local.read().map((c) => (c.id === id ? { ...c, status } : c)));
}

// DELETE
export async function deleteComplaint(id: string): Promise<void> {
  if (db) return deleteDoc(doc(db, COLLECTION, id));
  local.write(local.read().filter((c) => c.id !== id));
}
