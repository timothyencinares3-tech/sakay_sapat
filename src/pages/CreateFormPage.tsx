import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import InputField from "../components/forms/InputField";
import Button from "../components/common/Button";
import { useToast } from "../components/common/Toast";
import { createComplaint } from "../firebase/firestoreService";
import { COMPLAINT_TYPES, ROUTES } from "../utils/data";
import { validateComplaint, validateField } from "../utils/validation";
import type { ComplaintInput, FormErrors } from "../types";

type Values = ComplaintInput & { agree: boolean };
const EMPTY: Values = { name: "", contact: "", email: "", routeId: "", plate: "", type: "", date: "", details: "", agree: false };

export default function CreateFormPage() {
  const [params] = useSearchParams();
  const toast = useToast();
  const [values, setValues] = useState<Values>({ ...EMPTY, routeId: params.get("route") ?? "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState(false);
  const [ticket, setTicket] = useState<string | null>(null);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  };
  const onBlur = (name: keyof Values) => setErrors((er) => ({ ...er, [name]: validateField(name, values) }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validateComplaint(values);
    setErrors(errs);
    if (Object.keys(errs).length) return toast("Please fix the highlighted fields.", true);
    setSaving(true);
    try {
      const { agree: _agree, ...input } = values;
      const saved = await createComplaint(input);
      setTicket(saved.ticket);
      setValues(EMPTY);
      toast(`Saved as ${saved.ticket}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      toast("Could not save your complaint. Please try again.", true);
    } finally { setSaving(false); }
  }

  return (
    <main id="main">
      <section className="page-header"><div className="container"><h1>File a Complaint</h1><p>Report overcharging, refusal to convey, or unsafe driving.</p></div></section>
      <section className="section"><div className="container form-wrap">
        <div className="card">
          {ticket && <div className="success-box" aria-live="polite"><strong>Complaint submitted!</strong> Your ticket number is <strong>{ticket}</strong>. <Link to={`/tracker?ticket=${ticket}`}>Track it here →</Link></div>}
          <form className="form-grid" noValidate onSubmit={onSubmit}>
            <InputField id="name" label="Full name" required value={values.name} error={errors.name} onChange={onChange} onBlur={() => onBlur("name")} />
            <InputField id="contact" label="Mobile number" required placeholder="09XXXXXXXXX" value={values.contact} error={errors.contact} onChange={onChange} onBlur={() => onBlur("contact")} />
            <InputField id="email" label="Email (optional)" type="email" full value={values.email} error={errors.email} onChange={onChange} onBlur={() => onBlur("email")} />
            <InputField id="routeId" label="Route" as="select" required value={values.routeId} error={errors.routeId} onChange={onChange} onBlur={() => onBlur("routeId")}
              options={[{ value: "", label: "— Select route —" }, ...ROUTES.map((r) => ({ value: r.id, label: `${r.type}: ${r.name}` }))]} />
            <InputField id="plate" label="Plate / Body no." required placeholder="ABC 1234" value={values.plate} error={errors.plate} onChange={onChange} onBlur={() => onBlur("plate")} />
            <InputField id="type" label="Complaint type" as="select" required value={values.type} error={errors.type} onChange={onChange} onBlur={() => onBlur("type")}
              options={[{ value: "", label: "— Select type —" }, ...COMPLAINT_TYPES.map((t) => ({ value: t, label: t }))]} />
            <InputField id="date" label="Incident date" type="date" required value={values.date} error={errors.date} onChange={onChange} onBlur={() => onBlur("date")} />
            <InputField id="details" label="What happened?" as="textarea" full required maxLength={500} value={values.details} error={errors.details} onChange={onChange} onBlur={() => onBlur("details")} />
            <div className={`field full ${errors.agree ? "invalid" : ""}`}>
              <label><input type="checkbox" checked={values.agree} onChange={(e) => setValues((v) => ({ ...v, agree: e.target.checked }))} /> I confirm that the information above is true.</label>
              <p className="error-msg">{errors.agree}</p>
            </div>
            <div className="full"><Button type="submit" disabled={saving}>{saving ? "Submitting…" : "Submit Complaint"}</Button></div>
          </form>
        </div>
        <aside className="card"><h3>Tips</h3>
          <ul style={{ marginTop: ".8rem", display: "grid", gap: ".6rem", color: "var(--muted)" }}>
            <li>📝 Note the plate or body number painted on the vehicle.</li>
            <li>💬 Be specific: amount charged, time, place.</li>
            <li>🎫 Save your ticket number to track your complaint.</li>
          </ul></aside>
      </div></section>
    </main>
  );
}
