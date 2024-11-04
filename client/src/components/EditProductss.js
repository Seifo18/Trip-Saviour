import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom'; 
const EditProductss = () => {
  const navigate = useNavigate(); 
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [archivedProducts, setArchivedProducts] = useState([]); 
  const [searchTerm, setSearchTerm] = useState(""); // For searching by name
  const [minPrice, setMinPrice] = useState("");     // For filtering by minimum price
  const [maxPrice, setMaxPrice] = useState("");     // For filtering by maximum price

  // const [Details, setDetails] = useState('');
  // const [Price, setPrice] = useState('');
  // const [responseData, setResponseData] = useState(null); // To store response data
  const [editingProductId, setEditingProductId] = useState(null); // Track the product being edited
  const [editedDetails, setEditedDetails] = useState('');
  const [editedPrice, setEditedPrice] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:3002/products");
        if (response.data) {
          const filtered = response.data.filter((product) => product.Quantity > 0);
          setProducts(filtered);
          setFilteredProducts(filtered);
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

  const handleSort = async (event) => {
    // event.preventDefault();
    // try {
    //     const response = await axios.get("http://localhost:3002/sortRating");
    //     console.log(response.data);
    //     setFilteredProducts(response.data); // Store response data
    // } catch (error) {
    //     console.error("Error fetching data:", error);
    // }
      const sorted = [...filteredProducts].sort((a, b) => b.Ratings - a.Ratings);
      setFilteredProducts(sorted);
}
  // const handleEdit = async (event,productId) => {
  //   event.preventDefault();
  //   const id = productId;
  //   const data = {
  //     Details,
  //     Price
  //   };
  //   console.log("test");
  //   try {
  //       const response = await axios.put(`http://localhost:3002/editProductDetails/${id}`, data);
  //       console.log("test2");
  //       console.log(response.data);
  //       setResponseData(response.data); // Store response data
  //   } catch (error) {
  //       console.error("Error fetching data:", error);
  //   }
  // };

  const handleEdit = (productId) => {
    // Set the productId being edited
    setEditingProductId(productId);
    // Find the product to edit and prefill input fields
    const product = products.find((product) => product._id === productId);
    setEditedDetails(product?.Details || '');
    setEditedPrice(product?.Price || '');
  };

  const handleSave = async (productId) => {
    const data = {
      Details: editedDetails,
      Price: editedPrice,
    };

    try {
      const response = await axios.put(`http://localhost:3002/editProductDetails/${productId}`, data);
      console.log("Updated product:", response.data);
      // Update local state to reflect changes
      const updatedProducts = products.map((product) =>
        product._id === productId ? { ...product, Details: editedDetails, Price: editedPrice } : product
      );
      setProducts(updatedProducts);
      setFilteredProducts(updatedProducts);
      setEditingProductId(null); // Exit edit mode
    } catch (error) {
      console.error("Error updating product:", error);
    }
  };
  

  // Handle search and filters
  const handleSearch = () => {
    let filtered = products;

    // Search by product name
    if (searchTerm) {
      filtered = filtered.filter((product) =>
        product.Name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by price range
    if (minPrice) {
      filtered = filtered.filter((product) => product.Price >= parseFloat(minPrice));
    }
    if (maxPrice) {
      filtered = filtered.filter((product) => product.Price <= parseFloat(maxPrice));
    }

    setFilteredProducts(filtered);
  };
  const handleArchive = async (productId) => {
    try {
      await axios.put(`http://localhost:3002/archive/${productId}`); // Updated route to match backend
      const updatedProducts = products.filter((product) => product._id !== productId); // Remove from visible products
      setProducts(updatedProducts);
      setFilteredProducts(updatedProducts);
    } catch (error) {
      console.error("Error archiving product:", error);
    }
  };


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

  const filterContainerStyle = {
    margin: "20px 0",
  };
  const topRightButtonStyle = {
    position: "absolute",
    top: "20px",
    right: "20px",
  };

//   return (
//     <div style={containerStyle}>
//       <h2>Available Products</h2>

//       {/* Search and Filter Inputs */}
//       <div style={filterContainerStyle}>
//         <input
//           type="text"
//           placeholder="Search by product name"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />
//         <input
//           type="number"
//           placeholder="Min Price"
//           value={minPrice}
//           onChange={(e) => setMinPrice(e.target.value)}
//         />
//         <input
//           type="number"
//           placeholder="Max Price"
//           value={maxPrice}
//           onChange={(e) => setMaxPrice(e.target.value)}
//         />
//         <button onClick={handleSearch}>Search</button>
//         <div>
//             <div>
//                 <button onClick={handleSort}>Sort by Rating</button>
//             </div>
//             {/* <div>
//                 {responseData && (
//                 <div className='mt-3'>
//                     <h3>Sort Results:</h3>
//                     <pre>{JSON.stringify(responseData, null, 2)}</pre>
//                 </div>
//             )}
//             </div> */}
//         </div>
//       </div>

//       <div style={productListStyle}>
//         {filteredProducts.length === 0 ? (
//           <p>No products available.</p>
//         ) : (
//           filteredProducts.map((product) => (
//             <div key={product._id} style={productCardStyle}>
//               <button onClick={handleEdit(product.id)}>Edit</button>
//               <img src={product.Picture} alt={product.Name} style={productImageStyle} />
//               <h3 style={productTextStyle}>{product.Name}</h3>
//               <p>{product.Description || "No description available"}</p>
//               <p>
//                 <strong>Price:</strong> ${product.Price?.toFixed(2) || "N/A"}
//               </p>
//               <p>
//                 <strong>Seller ID:</strong> {product.sellerId || "Unknown"}
//               </p>
//               <p>
//                 <strong>Ratings:</strong> {product.Ratings ? `${product.Ratings} / 5` : "No ratings"}
//               </p>
//               <p>
//                 <strong>Reviews:</strong> {product.Reviews || "No reviews"}
//               </p>
//               <p>
//                 <strong>Quantity:</strong> {product.Quantity > 0 ? product.Quantity : "Out of stock"}
//               </p>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

return (
  <div style={containerStyle}>
    <h2>Available Products</h2>
    <Button style={topRightButtonStyle} variant="primary" onClick={() => navigate('/archived-products')}>
        Unarchive
      </Button>
    {/* Search and Filter Inputs */}
    <div style={filterContainerStyle}>
      <input
        type="text"
        placeholder="Search by product name"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <input
        type="number"
        placeholder="Min Price"
        value={minPrice}
        onChange={(e) => setMinPrice(e.target.value)}
      />
      <input
        type="number"
        placeholder="Max Price"
        value={maxPrice}
        onChange={(e) => setMaxPrice(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button> 
      <br />
      <button onClick={handleSort}>Sort by Rating</button>
    </div>

    <div style={productListStyle}>
      {filteredProducts.length === 0 ? (
        <p>No products available.</p>
      ) : (
        filteredProducts.map((product) => (
          <div key={product._id} style={productCardStyle}>
            {editingProductId === product._id ? (
              <div>
                <input
                  type="text"
                  value={editedDetails}
                  onChange={(e) => setEditedDetails(e.target.value)}
                  placeholder="Edit Details"
                />
                <input
                  type="number"
                  value={editedPrice}
                  onChange={(e) => setEditedPrice(e.target.value)}
                  placeholder="Edit Price"
                />
                <button onClick={() => handleSave(product._id)}>Save</button>
              </div>
            ) : (
              <div>
                <button onClick={() => handleEdit(product._id)}>Edit</button>
                <img src={product.Picture} alt={product.Name} style={productImageStyle} />
                <h3 style={productTextStyle}>{product.Name}</h3>
                <p>{product.Description || "No description available"}</p>
                <p>
                  <strong>Price:</strong> ${product.Price || "N/A"}
                </p>
                <p>
                  <strong>Details:</strong> {product.Details || "No details"}
                </p>
                <p>
                  <strong>Seller ID:</strong> {product.sellerId || "Unknown"}
                </p>
                <p>
                  <strong>Ratings:</strong> {product.Ratings ? `${product.Ratings} / 5` : "No ratings"}
                </p>
                <p>
                  <strong>Quantity:</strong> {product.Quantity > 0 ? product.Quantity : "Out of stock"}
                </p>
                <p>
                  <strong>Sold:</strong> {product.Sold || "0"}
                </p>
                <Button variant="danger" onClick={() => handleArchive(product._id)}>Archive</Button>
                
              </div>
            )}
          </div>
        ))
      )}
    </div>
  </div>
);
};

export default EditProductss;
