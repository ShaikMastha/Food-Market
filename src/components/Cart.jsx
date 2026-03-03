// import React from 'react';

// const Cart = ({ cartItems, onAdd, onRemove,onClear, onCheckout }) => {
//     const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
//     return(
//         <div className="cart">
//             <h3> Cart ({cartItems.reduce((a, b) => a + b.qty, 0)})</h3> 
//             {cartItems.length === 0 ? (
//                 <p>Cart is empty</p>
//             ) : (
//                 <>
//                 <ul className='cart-list'> 
//                     {cartItems.map((item) => (
//                         <li key={item.id}>< img src={item.image} alt= {item.name} />
//                         <div>
//                             <strong>{item.name}</strong><br/> Rupees{item.price} × {item.qty}
//                         </div>
//                         <div className="qty-controls">
//                             <button onClick={() => onRemove(item.id)}> - </button>
//                             <button onClick={() => onAdd(item)}> + </button>
//                             </div>
//                             </li>
//                     ))}
//                 </ul>
//                 <p><strong>Total:</strong>Rupees{total}</p>
//                 <button className="checkout-btn" onClick={onCheckout}>Checkout</button>
//                 <button className="clear-btn" onClick={onClear}>Clear Cart</button>
//                 </>
//             )}
//         </div>
//     );
// };

// export default Cart;


import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Cart.css';

const Cart = ({ cartItems, onAdd, onRemove, onClear, onCheckout }) => {
  const navigate = useNavigate();
  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="cart">
      <h3>🛒 Cart ({cartItems.reduce((a, b) => a + b.qty, 0)})</h3>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png" // ✅ Empty cart image (online CDN)
            alt="Empty cart"
            className="empty-cart-img"
          />
          <h2>Your cart is empty</h2>
          <p>You can go to the home page to explore food options</p>
          <button className="home-btn" onClick={() => navigate('/')}>
            🏠 Go to Home
          </button>
        </div>
      ) : (
        <>
          <ul className="cart-list">
            {cartItems.map((item) => (
              <li key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-img" />
                <div className="cart-info">
                  <strong>{item.name}</strong><br />
                  ₹{item.price} × {item.qty}
                </div>
                <div className="qty-controls">
                  <button onClick={() => onRemove(item.id)}>-</button>
                  <button onClick={() => onAdd(item)}>+</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-total">
            <p><strong>Total:</strong> ₹{total}</p>
          </div>
          <div className="cart-actions">
            <button className="checkout-btn" onClick={onCheckout}>✅ Checkout</button>
            <button className="clear-btn" onClick={onClear}>🗑️ Clear Cart</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
