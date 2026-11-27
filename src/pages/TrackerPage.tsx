import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import Button from "../components/common/Button";
import StatusBadge from "../components/forms/StatusBadge";
import { useToast } from "../components/common/Toast";
import { getComplaintByTicket } from "../firebase/firestoreService";
import { routeById } from "../utils/data";
import type { Complaint } from "../types";

const STEP = { "Pending": 1, "Under Review": 2, "Resolved": 3, "Rejected": 3 } as const;

export default function TrackerPage() {
  const [params, setParams] = useSearchParams();
  const toast = useToast();
  const [ticket, setTicket] = useState(params.get("ticket") ?? "");
  const [result, setResult] = useState<Complaint | null | undefined>(undefined);
  const [loading, setLoading] = useState(false);

  async function lookup(t: string) {
    setLoading(true);
    try { setResult(await getComplaintByTicket(t)); }
    catch { toast("Could not load the record. Check your connection.", true); }
    finally { setLoading(false); }
  }
  useEffect(() => { const t = params.get("ticket"); if (t) lookup(t); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!ticket.trim()) return toast("Enter a ticket number.", true);
    setParams({ ticket: ticket.trim().toUpperCase() });
    lookup(ticket);
  }

  return (
    <main id="main">
      <section className="page-header"><div className="container"><h1>Track Your Complaint</h1><p>Enter the ticket number you received (e.g. TC-123456).</p></div></section>
      <section className="section"><div className="container">
        <form className="toolbar" onSubmit={onSubmit}>
          <input placeholder="TC-123456" aria-label="Ticket number" value={ticket} onChange={(e) => setTicket(e.target.value)} />
          <Button variant="dark" type="submit">Track</Button>
        </form>
        <div aria-live="polite">
          {loading && <p className="loading">Searching…</p>}
          {!loading && result === null && <div className="card"><p className="error-msg">No complaint found with that ticket number.</p></div>}
          {!loading && result && (
            <article className="card">
              <h3>{result.ticket} <StatusBadge status={result.status} /></h3>
              <p><strong>{result.type}</strong> · {routeById(result.routeId)?.name} · Plate {result.plate}</p>
              <p className="meta">Incident date: {result.date}</p>
              <p style={{ marginTop: ".5rem" }}>{result.details}</p>
              <div className="timeline" aria-label={`Progress ${STEP[result.status]} of 3`}>
                {[1, 2, 3].map((i) => <span key={i} className={i <= STEP[result.status] ? "done" : ""} />)}
              </div>
            </article>
          )}
        </div>
      </div></section>
    </main>
  );
}
