import { useEffect, useState } from "react";
import api from "../api";
import OrderRow from "../components/OrderRow";

export default function Dashboard() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = () => {
    api.get("/orders").then(res => setOrders(res.data));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Orders Dashboard</h2>

      {orders.map(order => (
        <OrderRow
          key={order._id}
          order={order}
          onStatusUpdate={fetchOrders}
        />
      ))}
    </div>
  );
}
