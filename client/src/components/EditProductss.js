import React, { useEffect, useState } from "react";
import axios from "axios";

const EditProductss = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:3002/products");
        // Check if response data exists and filter products where Quantity > 0
        if (response.data) {
          const filteredProducts = response.data.filter((product) => product.Quantity > 0);
          setProducts(filteredProducts);
        } else {
          setError("No products found.");
        }
      } catch (err) {
        setError("Error fetching products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  const containerStyle = {
    padding: "20px",
    textAlign: "center",
  };

  const productListStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-around",
    marginTop: "20px",
  };

  const productCardStyle = {
    border: "1px solid #ccc",
    borderRadius: "5px",
    padding: "10px",
    margin: "10px",
    width: "300px",
    boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
  };

  const productImageStyle = {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  };

  const productTextStyle = {
    margin: "10px 0",
  };

  return (
    <div style={containerStyle}>
      <h2>Available Products</h2>
      <div style={productListStyle}>
        {products.length === 0 ? (
          <p>No products available.</p>
        ) : (
          products.map((product) => (
            <div key={product._id} style={productCardStyle}>
              <img src={product.Picture} alt={product.Name} style={productImageStyle} />
              <h3 style={productTextStyle}>{product.Name}</h3>
              <p>{product.Description || "No description available"}</p>
              <p>
                <strong>Price:</strong> ${product.Price?.toFixed(2) || "N/A"}
              </p>
              <p>
                <strong>Seller ID:</strong> {product.sellerId || "Unknown"}
              </p>
              <p>
                <strong>Ratings:</strong> {product.Ratings ? `${product.Ratings} / 5` : "No ratings"}
              </p>
              <p>
                <strong>Reviews:</strong> {product.Reviews || "No reviews"}
              </p>
              <p>
                <strong>Quantity:</strong> {product.Quantity}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default EditProductss;
