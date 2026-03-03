import React from "react";
import "../styles/OrderHistory.css";
export default function OrderHistory({ history }) {
  return (
    <div className="history">
      <h3>🧾 Order History</h3>
      {history.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        history.map((o, i) => (
          <div key={i} className="order-card">
            <div>{o.date}</div>
            <ul>
              {o.items.map((x) => (
                <li key={x.id}>
                  {x.name} × {x.qty}
                </li>
              ))}
            </ul>
            {/* ₹ omitted for brevity */}
            <div>Total: ₹{o.total}</div>
          </div>
        ))
      )}
    </div>
  );
}
