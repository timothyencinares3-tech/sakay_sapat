import { useEffect, useState } from "react";
import StatCard from "../components/cards/StatCard";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import StatusBadge from "../components/forms/StatusBadge";
import { useToast } from "../components/common/Toast";
import { deleteComplaint, getComplaints, updateComplaintStatus } from "../firebase/firestoreService";
import { isFirebaseConfigured } from "../firebase/config";
import { STATUSES } from "../utils/data";
import type { Complaint, ComplaintStatus } from "../types";

// ==========================================
// ADMIN PIN (Puwede mong baguhin dito kahit kailan)
// ==========================================
const ADMIN_PIN = "1234";

export default function AdminDashboardPage() {
  const toast = useToast();
  const [list, setList] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [toDelete, setToDelete] = useState<Complaint | null>(null);

  // Security Gate State (Naka-save sa tab session)
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    return sessionStorage.getItem("sakay_admin_unlocked") === "true";
  });
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");

  async function load() {
    setLoading(true);
    try {
      setList(await getComplaints());
    } catch {
      toast("Failed to load complaints.", true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (isUnlocked) {
      load();
    }
  }, [isUnlocked]); // eslint-disable-line react-hooks/exhaustive-deps

  function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    if (pinInput === ADMIN_PIN) {
      sessionStorage.setItem("sakay_admin_unlocked", "true");
      setIsUnlocked(true);
      setPinError("");
      setPinInput("");
      toast("Admin Access Granted");
    } else {
      setPinError("Incorrect PIN. Access denied.");
    }
  }

  function handleLock() {
    sessionStorage.removeItem("sakay_admin_unlocked");
    setIsUnlocked(false);
    toast("Admin Portal Locked");
  }

  async function changeStatus(c: Complaint, status: ComplaintStatus) {
    await updateComplaintStatus(c.id, status);
    setList((l) => l.map((x) => (x.id === c.id ? { ...x, status } : x)));
    toast(`${c.ticket} → ${status}`);
  }

  async function confirmDelete() {
    if (!toDelete) return;
    await deleteComplaint(toDelete.id);
    setList((l) => l.filter((x) => x.id !== toDelete.id));
    toast(`${toDelete.ticket} deleted`);
    setToDelete(null);
  }

  const shown = filter === "All" ? list : list.filter((c) => c.status === filter);

  return (
    <main id="main">
      <section className="page-header">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <h1>Admin Dashboard</h1>
              <p>Review and act on commuter complaints.</p>
              <p className="mode-note" style={{ color: "#c9cfdd" }}>
                Data source: {isFirebaseConfigured ? "Firebase Cloud Firestore" : "Local storage (add Firebase keys in .env)"}
              </p>
            </div>
            {isUnlocked && (
              <Button variant="outline" size="sm" onClick={handleLock}>
                🔒 Lock Admin
              </Button>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {!isUnlocked ? (
            /* PIN Gate Screen */
            <div className="card" style={{ maxWidth: 440, margin: "2rem auto", textAlign: "center", padding: "2.5rem 2rem" }}>
              <div style={{ fontSize: "3rem", marginBottom: "0.75rem" }}>🔒</div>
              <h2 style={{ marginBottom: "0.5rem" }}>Admin Security Gate</h2>
              <p style={{ color: "var(--muted, #666)", marginBottom: "1.5rem", fontSize: "0.95rem" }}>
                Authorized personnel only. Enter the admin PIN to review, resolve, or delete commuter complaints.
              </p>
              <form onSubmit={handleUnlock} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <input
                  type="password"
                  maxLength={10}
                  placeholder="Enter PIN (e.g. 1234)"
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    setPinError("");
                  }}
                  style={{
                    padding: "0.85rem 1rem",
                    fontSize: "1.3rem",
                    textAlign: "center",
                    letterSpacing: "0.25em",
                    borderRadius: "8px",
                    border: pinError ? "2px solid #e53e3e" : "1px solid #ccc",
                    outline: "none",
                  }}
                  autoFocus
                />
                {pinError && (
                  <p style={{ color: "#e53e3e", fontSize: "0.9rem", margin: 0, fontWeight: 600 }}>
                    {pinError}
                  </p>
                )}
                <Button type="submit" variant="primary">
                  Unlock Dashboard
                </Button>
              </form>
            </div>
          ) : (
            /* Unlocked Admin Dashboard */
            <>
              <div className="admin-stats">
                <StatCard value={list.length} label="Total" />
                {STATUSES.map((s) => (
                  <StatCard key={s} value={list.filter((c) => c.status === s).length} label={s} />
                ))}
              </div>
              <div className="toolbar">
                <select aria-label="Filter by status" value={filter} onChange={(e) => setFilter(e.target.value)}>
                  <option>All</option>
                  {STATUSES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <Button variant="outline" size="sm" onClick={load}>
                  Refresh
                </Button>
              </div>
              {loading ? (
                <p className="loading">Loading complaints…</p>
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Ticket</th>
                        <th>Complainant</th>
                        <th>Type / Plate</th>
                        <th>Details</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shown.length ? (
                        shown.map((c) => (
                          <tr key={c.id}>
                            <td>{c.ticket}</td>
                            <td>
                              {c.name}
                              <br />
                              <small>{c.contact}</small>
                            </td>
                            <td>
                              {c.type}
                              <br />
                              <small>{c.plate}</small>
                            </td>
                            <td>{c.details}</td>
                            <td>
                              <StatusBadge status={c.status} />
                            </td>
                            <td className="actions">
                              <select
                                aria-label={`Change status of ${c.ticket}`}
                                value={c.status}
                                onChange={(e) => changeStatus(c, e.target.value as ComplaintStatus)}
                              >
                                {STATUSES.map((s) => (
                                  <option key={s}>{s}</option>
                                ))}
                              </select>
                              <Button variant="danger" size="sm" onClick={() => setToDelete(c)}>
                                Delete
                              </Button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} className="empty">
                            No complaints in this category.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <Modal
        open={!!toDelete}
        title="Delete complaint?"
        onClose={() => setToDelete(null)}
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => setToDelete(null)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" onClick={confirmDelete}>
              Delete
            </Button>
          </>
        }
      >
        <p>
          This will permanently remove <strong>{toDelete?.ticket}</strong>.
        </p>
      </Modal>
    </main>
  );
}
