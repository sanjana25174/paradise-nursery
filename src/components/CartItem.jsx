import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from '../CartSlice';

function CartItem() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleIncrease = (item) => {
    dispatch(updateQuantity({
      id: item.id,
      quantity: item.quantity + 1
    }));
  };

  const handleDecrease = (item) => {
    if (item.quantity <= 1) {
      dispatch(removeItem(item.id));
    } else {
      dispatch(updateQuantity({
        id: item.id,
        quantity: item.quantity - 1
      }));
    }
  };

  const handleCheckout = () => {
    alert('Thank you for shopping at Paradise Nursery! 🌿');
  };

  return (
    <div className="cart-container">
      <h1 className="cart-title">Your Shopping Cart 🛒</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty!</h2>
          <p>Add some beautiful plants to your cart.</p>
          <a href="/products" className="continue-shopping-btn">
            Continue Shopping
          </a>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map(item => (
              <div className="cart-item-card" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />

                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.name}</h3>

                  <p className="cart-item-price">
                    Price: ₹{item.price}
                  </p>

                  <div className="quantity-controls">
                    <button
                      className="decrease-btn"
                      onClick={() => handleDecrease(item)}
                    >
                      −
                    </button>

                    <span className="item-quantity">
                      {item.quantity}
                    </span>

                    <button
                      className="increase-btn"
                      onClick={() => handleIncrease(item)}
                    >
                      +
                    </button>
                  </div>

                  <p className="item-total">
                    Item Total: ₹{item.price * item.quantity}
                  </p>

                  <button
                    className="remove-item-btn"
                    onClick={() => dispatch(removeItem(item.id))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Total Amount: ₹{total}</h2>

            <button
              className="checkout-btn"
              onClick={handleCheckout}
            >
              Checkout
            </button>

            <a href="/products" className="continue-shopping-btn">
              Continue Shopping
            </a>
          </div>
        </>
      )}
    </div>
  );
}

export default CartItem;
