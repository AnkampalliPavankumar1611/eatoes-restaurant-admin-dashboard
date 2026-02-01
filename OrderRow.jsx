import api from "../api";

export default function OrderRow({ order, onStatusUpdate }) {
  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;

    try {
      await api.patch(`/orders/${order._id}`, {
        status: newStatus
      });
      onStatusUpdate();
    } catch (error) {
      alert("Failed to update order status");
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: 12,
        marginBottom: 10,
        borderRadius: 6
      }}
    >
      <h4>Order ID: {order._id}</h4>

      <ul>
        {order.items.map((item, index) => (
          <li key={index}>
            {item.menuItem?.name} × {item.quantity}
          </li>
        ))}
      </ul>

      <label>Status: </label>
      <select value={order.status} onChange={handleStatusChange}>
        <option value="Pending">Pending</option>
        <option value="Preparing">Preparing</option>
        <option value="Completed">Completed</option>
      </select>
    </div>
  );
}
