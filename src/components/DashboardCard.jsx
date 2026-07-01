import "../styles/cards.css";

function DashboardCard({ title, value, subtitle, badge }) {
  return (
    <div className="dashboard-card">
      <div className="card-top">
        <h4>{title}</h4>

        {badge && <span className="card-badge">{badge}</span>}
      </div>

      <h2>{value}</h2>

      <p>{subtitle}</p>
    </div>
  );
}

export default DashboardCard;