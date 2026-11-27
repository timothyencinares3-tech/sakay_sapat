import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

const ToastCtx = createContext<(msg: string, error?: boolean) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [t, setT] = useState<{ msg: string; error: boolean; show: boolean }>({ msg: "", error: false, show: false });
  const toast = useCallback((msg: string, error = false) => {
    setT({ msg, error, show: true });
    window.setTimeout(() => setT((s) => ({ ...s, show: false })), 3000);
  }, []);
  return (
    <ToastCtx.Provider value={toast}>
      {children}
      <div className={`toast ${t.show ? "show" : ""} ${t.error ? "error" : ""}`} role="status">{t.msg}</div>
    </ToastCtx.Provider>
  );
}
