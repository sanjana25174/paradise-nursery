import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../CartSlice';

const plants = [
  {
    id: 1,
    name: 'Snake Plant',
    price: 299,
    category: 'Indoor Plants',
    image: 'https://images.unsplash.com/photo-1593482892290-f5497f7d8b5c?auto=format&fit=crop&w=500&q=80',
    description: 'A beautiful, low-maintenance indoor plant.'
  },
  {
    id: 2,
    name: 'Peace Lily',
    price: 399,
    category: 'Indoor Plants',
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=500&q=80',
    description: 'Elegant plant with beautiful green leaves.'
  },
  {
    id: 3,
    name: 'ZZ Plant',
    price: 349,
    category: 'Indoor Plants',
    image: 'https://images.unsplash.com/photo-1632207691143-7e9a6e3a8c16?auto=format&fit=crop&w=500&q=80',
    description: 'Perfect for decorating your home.'
  },
  {
    id: 4,
    name: 'Aloe Vera',
    price: 199,
    category: 'Succulents',
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=500&q=80',
    description: 'A popular succulent plant.'
  },
  {
    id: 5,
    name: 'Echeveria',
    price: 249,
    category: 'Succulents',
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=500&q=80',
    description: 'A lovely rosette-shaped succulent.'
  },
  {
    id: 6,
    name: 'Jade Plant',
    price: 299,
    category: 'Succulents',
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=500&q=80',
    description: 'A compact plant with thick green leaves.'
  },
  {
    id: 7,
    name: 'Rose',
    price: 249,
    category: 'Flowering Plants',
    image: 'https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=500&q=80',
    description: 'Beautiful roses to brighten your garden.'
  },
  {
    id: 8,
    name: 'Hibiscus',
    price: 199,
    category: 'Flowering Plants',
    image: 'https://images.unsplash.com/photo-1563861826100-9cb4e8f2f5b6?auto=format&fit=crop&w=500&q=80',
    description: 'A colorful flowering garden plant.'
  },
  {
    id: 9,
    name: 'Orchid',
    price: 499,
    category: 'Flowering Plants',
    image: 'https://images.unsplash.com/photo-1566907225473-6f4a5e3f3b3a?auto=format&fit=crop&w=500&q=80',
    description: 'An elegant plant with stunning flowers.'
  },
  {
    id: 10,
    name: 'Money Plant',
    price: 249,
    category: 'Hanging Plants',
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=500&q=80',
    description: 'A lovely trailing plant for your home.'
  },
  {
    id: 11,
    name: 'Spider Plant',
    price: 199,
    category: 'Hanging Plants',
    image: 'https://images.unsplash.com/photo-1572688484438-0899d4a697b7?auto=format&fit=crop&w=500&q=80',
    description: 'Perfect for hanging baskets.'
  },
  {
    id: 12,
    name: 'Boston Fern',
    price: 349,
    category: 'Hanging Plants',
    image: 'https://images.unsplash.com/photo-1597050887825-9a9c3e5f8f6a?auto=format&fit=crop&w=500&q=80',
    description: 'A lush green plant with delicate leaves.'
  }
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const categories = [
    'Indoor Plants',
    'Succulents',
    'Flowering Plants',
    'Hanging Plants'
  ];

  const getCartItem = (plantId) =>
    cartItems.find(item => item.id === plantId);

  return (
    <div className="product-list-page">

      <nav className="product-navbar">
        <h2>🌿 Paradise Nursery</h2>

        <div className="product-nav-links">
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/cart">
            🛒 Cart ({cartItems.reduce(
              (total, item) => total + item.quantity, 0
            )})
          </a>
        </div>
      </nav>

      <section className="products-intro">
        <h1>Our Beautiful Plants</h1>
        <p>Bring nature into your home with our lovely plants.</p>
      </section>

      {categories.map(category => (
        <section className="plant-category" key={category}>
          <h2>{category}</h2>

          <div className="product-grid">
            {plants
              .filter(plant => plant.category === category)
              .map(plant => {
                const cartItem = getCartItem(plant.id);

                return (
                  <div className="product-card" key={plant.id}>
                    <img
                      src={plant.image}
                      alt={plant.name}
                      className="product-image"
                    />

                    <h3>{plant.name}</h3>

                    <p className="product-description">
                      {plant.description}
                    </p>

                    <p className="product-price">
                      ₹{plant.price}
                    </p>

                    {cartItem && (
                      <p className="quantity-info">
                        In Cart: {cartItem.quantity}
                      </p>
                    )}

                    <button
                      className="add-to-cart-btn"
                      onClick={() => dispatch(addItem(plant))}
                    >
                      {cartItem ? 'Add More' : 'Add to Cart'}
                    </button>
                  </div>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;
