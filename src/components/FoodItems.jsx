import React from 'react';

const FoodItem = ({item, onAdd}) => (
    <div className="food-item">
        <img src = {item.image}  alt= {item.name} className="food-image" />
        <h4>{item.name}</h4>
        <p>Rupees{item.price}</p>
        <button onClick={() => onAdd(item)}> Add to Cart</button>
    </div>
);

export default FoodItem