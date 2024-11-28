import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from 'react-router-dom';

const Cart = () => {
  const location = useLocation();
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const id = location.state?.id;

  useEffect(() => {
    if (!id) {
      setError("No Tourist ID provided.");
      setLoading(false);
      return;
    }

    const fetchCart = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:3002/tourists/cart/${id}`);
        setCart(response.data.cart);
        setError("");
      } catch (err) {
        console.error("Cart fetch error:", err);
        setError("Failed to load cart. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [id]);

  const handleQuantityChange = async (productId, newQuantity) => {
    try {
      if (newQuantity < 0) {
        setError("Quantity cannot be negative.");
        return;
      }

      const response = await axios.put(`http://localhost:3002/tourists/changeAmountInCart/${id}`, {
        productId,
        quantity: newQuantity,
      });

      setCart(response.data.cart); // Update cart with new quantities
      setError("");
    } catch (err) {
      console.error("Quantity change error:", err);
      setError("Failed to update quantity.");
    }
  };

  const removeFromCart = async (productId) => {
    const confirmDelete = window.confirm("Are you sure you want to remove this item from your cart?");
    
    if (!confirmDelete) return;

    try {
      const response = await axios.delete(`http://localhost:3002/tourists/removeFromCart/${id}`, {
        data: { productId },
      });
      setCart(response.data.cart); // Update cart after removal
    } catch (err) {
      setError("Failed to remove product from cart.");
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <>
      <style>
        {`
        .cart-container {
          padding: 20px;
          max-width: 1200px;
          margin: auto;
        }

        .cart-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }

        .cart-card {
          border: 1px solid #ddd;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s;
        }

        .cart-card:hover {
          transform: scale(1.05);
        }

        .cart-card-img {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }

        .cart-card-details {
          padding: 15px;
        }

        .cart-card-details h3 {
          margin: 0 0 10px;
        }

        .cart-card-details p {
          margin: 5px 0;
        }

        .btn-remove,
        .btn-checkout,
        .btn-quantity {
          margin-top: 10px;
          padding: 10px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }

        .btn-remove {
          background-color: #dc3545;
          color: white;
        }

        .btn-checkout {
          background-color: #007bff;
          color: white;
        }

        .btn-quantity {
          background-color: #f0f0f0;
          color: #333;
        }

        .quantity-control {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .quantity-control button {
          padding: 5px 10px;
          cursor: pointer;
        }
      `}
      </style>

      <div className="cart-container">
        <h2>Your Cart</h2>
        {cart.length === 0 ? (
          <div>No items in your cart</div>
        ) : (
          <div className="cart-grid">
            {cart.map((item, index) => (
              <div className="cart-card" key={index}>
                <img
                  src={item.product.Picture || "placeholder.jpg"}
                  alt={item.product.Name}
                  className="cart-card-img"
                />
                <div className="cart-card-details">
                  <h3>{item.product.Name}</h3>
                  <p>{item.product.Description}</p>
                  <p>Price: ${item.product.Price}</p>
                  <p>Total: ${item.product.Price * item.quantity}</p>
                  <div className="quantity-control">
                    <button
                      className="btn-quantity"
                      onClick={() => handleQuantityChange(item.product._id, item.quantity - 1)}
                      disabled={item.quantity === 1}
                    >
                      -
                    </button>
                    <p>Quantity: {item.quantity}</p>
                    <button
                      className="btn-quantity"
                      onClick={() => handleQuantityChange(item.product._id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button 
                    className="btn-remove" 
                    onClick={() => removeFromCart(item.product._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        <div>
          <button className="btn-checkout">Proceed to Checkout</button>
        </div>
      </div>
    </>
  );
};

export default Cart;
