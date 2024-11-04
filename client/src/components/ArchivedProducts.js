import React, { useEffect, useState } from "react";
import axios from "axios";

const ArchivedProducts = () => {
  const [archivedProducts, setArchivedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchArchivedProducts = async () => {
      try {
        const response = await axios.get("http://localhost:3002/archived-products");
        setArchivedProducts(response.data);
      } catch (err) {
        setError("Error fetching archived products.");
      } finally {
        setLoading(false);
      }
    };
    fetchArchivedProducts();
  }, []);

  const handleUnarchive = async (productId) => {
    try {
      await axios.put(`http://localhost:3002/unarchive/${productId}`);
      setArchivedProducts(archivedProducts.filter(product => product._id !== productId));
    } catch (error) {
      console.error("Error unarchiving product:", error);
    }
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Archived Products</h2>
      {archivedProducts.map((product) => (
        <div key={product._id} style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
          <h3>{product.Name}</h3>
          <button onClick={() => handleUnarchive(product._id)}>Unarchive</button>
        </div>
      ))}
    </div>
  );
};

export default ArchivedProducts;
