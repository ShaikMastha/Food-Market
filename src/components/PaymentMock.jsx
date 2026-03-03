import React from "react";
import "../styles/PaymentMock.css";

const PaymentMock = ({ total, onSuccess, onCancel }) => (
  <div className="modal-overlay">
    <div className="payment-box">
      <h2>💳 Mock Payment Gateway</h2>
      <p>Amount to pay: ₹{total}</p>
      <button className="pay-btn" onClick={onSuccess}>Pay Now</button>
      <button className="cancel-btn" onClick={onCancel}>Cancel</button>
    </div>
  </div>
);

export default PaymentMock;
