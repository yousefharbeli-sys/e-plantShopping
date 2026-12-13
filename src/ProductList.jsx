import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css';
import CartItem from './CartItem';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // احتفظ بمصفوفة plantsArray الموجودة لديك هنا كما هي دون تغيير

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({ ...prev, [plant.name]: true }));
  };

  return (
    <div>
      <div className="navbar">
        <a href="/" onClick={(e) => { e.preventDefault(); onHomeClick(); }}>Paradise Nursery</a>
        <a href="#" onClick={(e) => { e.preventDefault(); setShowCart(false); }}>Plants</a>
        <a href="#" onClick={(e) => { e.preventDefault(); setShowCart(true); }}>Cart ({totalItems})</a>
      </div>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((cat) => (
            <div key={cat.category}>
              <h2>{cat.category}</h2>
              <div className="product-list">
                {cat.plants.map((plant) => (
                  <div className="product-card" key={plant.name}>
                    <img src={plant.image} alt={plant.name} />
                    <h3>{plant.name}</h3>
                    <p>{plant.cost}</p>
                    <button
                      disabled={addedToCart[plant.name]}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={(e) => { e.preventDefault(); setShowCart(false); }} />
      )}
    </div>
  );
}
export default ProductList;
