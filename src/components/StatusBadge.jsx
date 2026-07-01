function StatusBadge({ status }) {
  let className = "status";

  if (status === "Paid") className += " paid";
  else if (status === "Pending") className += " pending";
  else className += " refunded";

  return <span className={className}>{status}</span>;
}

export default StatusBadge;