function OrderCard({ order, onAdvance }) {
  return (
    <div className="order-card">

      <div className="order-header">
        <h3>{order.id}</h3>

        <span>{order.time}</span>
      </div>

      <p className="table-number">
        {order.table}
      </p>

      <ul className="items-list">
        {order.items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <div className="order-footer">

        <span>{order.chef}</span>

        <button
          className="advance-btn"
          onClick={() => onAdvance(order.id)}
        >
          Advance →
        </button>

      </div>

    </div>
  );
}

export default OrderCard;