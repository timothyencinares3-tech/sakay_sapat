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

export default function AdminDashboardPage() {
  const toast = useToast();
  const [list, setList] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [toDelete, setToDelete] = useState<Complaint | null>(null);

  async function load() {
    setLoading(true);
    try { setList(await getComplaints()); } catch { toast("Failed to load complaints.", true); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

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
      <section className="page-header"><div className="container"><h1>Admin Dashboard</h1>
        <p>Review and act on commuter complaints.</p>
        <p className="mode-note" style={{ color: "#c9cfdd" }}>Data source: {isFirebaseConfigured ? "Firebase Cloud Firestore" : "Local storage (add Firebase keys in .env)"}</p>
      </div></section>
      <section className="section"><div className="container">
        <div className="admin-stats">
          <StatCard value={list.length} label="Total" />
          {STATUSES.map((s) => <StatCard key={s} value={list.filter((c) => c.status === s).length} label={s} />)}
        </div>
        <div className="toolbar">
          <select aria-label="Filter by status" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>All</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <Button variant="outline" size="sm" onClick={load}>Refresh</Button>
        </div>
        {loading ? <p className="loading">Loading complaints…</p> : (
          <div className="table-wrap"><table>
            <thead><tr><th>Ticket</th><th>Complainant</th><th>Type / Plate</th><th>Details</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {shown.length ? shown.map((c) => (
                <tr key={c.id}>
                  <td>{c.ticket}</td>
                  <td>{c.name}<br /><small>{c.contact}</small></td>
                  <td>{c.type}<br /><small>{c.plate}</small></td>
                  <td>{c.details}</td>
                  <td><StatusBadge status={c.status} /></td>
                  <td className="actions">
                    <select aria-label={`Change status of ${c.ticket}`} value={c.status} onChange={(e) => changeStatus(c, e.target.value as ComplaintStatus)}>
                      {STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                    <Button variant="danger" size="sm" onClick={() => setToDelete(c)}>Delete</Button>
                  </td>
                </tr>
              )) : <tr><td colSpan={6} className="empty">No complaints in this category.</td></tr>}
            </tbody>
          </table></div>
        )}
      </div></section>
      <Modal open={!!toDelete} title="Delete complaint?" onClose={() => setToDelete(null)}
        actions={<><Button variant="outline" size="sm" onClick={() => setToDelete(null)}>Cancel</Button><Button variant="danger" size="sm" onClick={confirmDelete}>Delete</Button></>}>
        <p>This will permanently remove <strong>{toDelete?.ticket}</strong>.</p>
      </Modal>
    </main>
  );
}
