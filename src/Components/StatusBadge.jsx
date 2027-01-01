const styles = {
  active: "bg-success/10 text-success",
  expiring: "bg-accent/10 text-accent",
  expired: "bg-danger/10 text-danger",
};
const labels = { active: "Active", expiring: "Expiring Soon", expired: "Expired" };

export default function StatusBadge({ status }) {
  return <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${styles[status]}`}>{labels[status]}</span>;
}