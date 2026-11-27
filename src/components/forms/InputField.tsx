import type { ChangeEvent, FocusEvent } from "react";

interface InputFieldProps {
  id: string; label: string; value: string; error?: string; required?: boolean; full?: boolean;
  as?: "input" | "select" | "textarea"; type?: string; placeholder?: string; options?: { value: string; label: string }[];
  maxLength?: number;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  onBlur?: (e: FocusEvent<HTMLElement>) => void;
}

export default function InputField({ id, label, value, error, required, full, as = "input", type = "text", placeholder, options = [], maxLength, onChange, onBlur }: InputFieldProps) {
  const common = { id, name: id, value, onChange, onBlur, "aria-invalid": !!error, "aria-describedby": `${id}-err` };
  return (
    <div className={`field ${full ? "full" : ""} ${error ? "invalid" : ""}`}>
      <label htmlFor={id}>{label} {required && <span className="req">*</span>}</label>
      {as === "select" ? (
        <select {...common}>{options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
      ) : as === "textarea" ? (
        <>
          <textarea {...common} rows={5} maxLength={maxLength} />
          {maxLength && <div className="char-count">{value.length}/{maxLength}</div>}
        </>
      ) : (
        <input {...common} type={type} placeholder={placeholder} />
      )}
      <p className="error-msg" id={`${id}-err`}>{error}</p>
    </div>
  );
}
