// AdminProductPage.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminFinal.css'; // Import CSS here

const AdminProductPage = () => {
  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productResponse = await axios.get('http://localhost:3002/products');
        setProducts(productResponse.data); // Store the fetched product data
      } catch (error) {
        console.error('Error fetching product data:', error);
      }
    };

    fetchProducts();
  }, []);
  
  return (
    <div className="admin-container">
      <h1 className="admin-title">Product Inventory</h1>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Quantity</th>
            <th>Sold</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item) => (
            <tr key={item._id}>
              <td>{item.Name}</td>
              <td>{item.Quantity}</td>
              <td>{item.Sold}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminProductPage;
