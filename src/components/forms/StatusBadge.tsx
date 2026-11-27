import type { ComplaintStatus } from "../../types";

const CLASS: Record<ComplaintStatus, string> = { "Pending": "pending", "Under Review": "review", "Resolved": "resolved", "Rejected": "rejected" };

export default function StatusBadge({ status }: { status: ComplaintStatus }) {
  return <span className={`badge badge-${CLASS[status]}`}>{status}</span>;
}
