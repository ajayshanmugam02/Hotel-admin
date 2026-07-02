import OrderCard from "./OrderCard";

function KitchenColumn({
  title,
  orders,
  onAdvance,
}) {
  return (
    <div className="kitchen-column">

      <div className="column-header">

        <h2>{title}</h2>

        <span>{orders.length}</span>

      </div>

      {orders.map((order) => (

        <OrderCard
          key={order.id}
          order={order}
          onAdvance={onAdvance}
        />

      ))}

    </div>
  );
}

export default KitchenColumn;