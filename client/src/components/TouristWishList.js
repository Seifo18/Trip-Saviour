import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from 'react-router-dom';

const Wishlist = () => {
  const location = useLocation();
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const id = location.state?.id;

  useEffect(() => {
    if (!id) {
      setError("No Tourist ID provided.");
      setLoading(false);
      return;
    }

    const fetchWishlist = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:3002/tourists/wishlist/${id}`);
        console.log(response.data);  // Check if the response is correct
        setWishlist(response.data.wishlist);
        setError("");
      } catch (err) {
        console.error("Wishlist fetch error:", err);
        setError("Failed to load wishlist. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, [id]);

  const removeFromWishlist = async (productId) => {
    const confirmDelete = window.confirm("Are you sure you want to remove this item from your wishlist?");
    
    if (!confirmDelete) return;
    
    try {
      const response = await axios.delete(`http://localhost:3002/tourists/removeFromWishlist/${id}`, {
        data: { productId },
      });
      setWishlist((prevWishlist) => prevWishlist.filter(item => item._id !== productId)) ; // Update wishlist after removal
    } catch (err) {
      setError("Failed to remove product from wishlist.");
    }
  };

  const moveToCartFromWishlist = async (productId) => {
    const confirmMove = window.confirm("Are you sure you want to move this item to your cart?");
    
    if (!confirmMove) return; // If user cancels, do nothing
    
    try {
      const response = await axios.put(`http://localhost:3002/tourists/addToCartFromWishlist/${id}`, {
        productId,
        quantity: 1, // Default quantity, you can modify this if needed
      });
      setWishlist((prevWishlist) => prevWishlist.filter(item => item._id !== productId)) ; // Update wishlist after moving
      // Optionally, update cart state here as well (if needed)
      alert("Product successfully moved to cart!");
    } catch (err) {
      console.error("Error moving product to cart:", err);
      setError("Failed to move product to cart.");
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <>
      <style>
        {`
        .wishlist-container {
          padding: 20px;
          max-width: 1200px;
          margin: auto;
        }

        .wishlist-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }

        .wishlist-card {
          border: 1px solid #ddd;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s;
        }

        .wishlist-card:hover {
          transform: scale(1.05);
        }

        .wishlist-card-img {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }

        .wishlist-card-details {
          padding: 15px;
        }

        .wishlist-card-details h3 {
          margin: 0 0 10px;
        }

        .wishlist-card-details p {
          margin: 5px 0;
        }

        .btn-add-to-cart,
        .btn-remove,
        .btn-move-to-cart {
          margin-top: 10px;
          padding: 10px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }

        .btn-add-to-cart {
          background-color: #28a745;
          color: white;
        }

        .btn-remove {
          background-color: #dc3545;
          color: white;
        }

        .btn-move-to-cart {
          background-color: #007bff;
          color: white;
        }
      `}
      </style>

      <div className="wishlist-container">
        <h2>Your Wishlist</h2>
        {wishlist && wishlist.length === 0 ? (
          <div>No items in your wishlist</div>
        ) : (
          <div className="wishlist-grid">
            {wishlist?.map((product, index) => (
  <div className="wishlist-card" key={product._id || index}>
    <img
      src={product.Picture || "placeholder.jpg"}
      alt={product.Name}
      className="wishlist-card-img"
    />
    <div className="wishlist-card-details">
      <h3>{product.Name}</h3>
      <p>{product.Description}</p>
      <p>Price: ${product.Price}</p>
      <p>Available: {product.Quantity}</p>
      <button 
        className="btn-add-to-cart"  
        onClick={() => moveToCartFromWishlist(product._id)}
      >
        Add to Cart
      </button>
      <button 
        className="btn-remove" 
        onClick={() => removeFromWishlist(product._id)}
      >
        Remove
      </button>
    </div>
  </div>
))}
          </div>
        )}
      </div>
    </>
  );
};

export default Wishlist;
