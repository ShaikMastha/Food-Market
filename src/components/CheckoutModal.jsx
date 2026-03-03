// import React from 'react';

// import './CheckoutModal.css';
// const CheckoutModal = ({ cartItems, onClose}) => {
//     const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

//     const handlePlaceorder = () => {
//         alert("🎉 Order placed successfully!");
//         onClose();
//     };
//     return(
//         <div className="modal-overlay">
//             <div className="modal-content">
//                 <h2>🧾 Checkout Summary</h2>
//                 <ul>{cartItems.map((item)=>(
//                     <li key={item.id}>
//                         {item.name} x {item.qty} = Rupees{item.qty} * {item.price}
//                     </li>
//                 ))}
//                 </ul>
//                 <h3>Total: Rupees{total}</h3>
//                 <button className="place-btn" onClick={handlePlaceorder}>Place Order</button>
//                 <button className="close-btn" onClick={onClose}>Cancel</button>
//             </div>
//         </div>
//     );
// };

// export default CheckoutModal;

import React from "react";
import "./CheckoutModal.css";

const CheckoutModal = ({ cartItems, total, onClose, onPlace }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>🧾 Checkout Summary</h2>

        <ul className="checkout-list">
          {cartItems.map((item) => (
            <li key={item.id}>
              <span>{item.name}</span>
              <span>
                {item.qty} × ₹{item.price} = ₹{item.qty * item.price}
              </span>
            </li>
          ))}
        </ul>

        <h3 className="checkout-total">Total: ₹{total.toFixed(2)}</h3>

        <div className="checkout-actions">
          <button className="place-btn" onClick={onPlace}>
            ✅ Place Order
          </button>
          <button className="close-btn" onClick={onClose}>
            ❌ Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
