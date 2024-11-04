import React, { useEffect, useState } from "react";
import axios from "axios";
import CurrencySelector from "./CurrencySelector"; // Make sure to import the CurrencySelector component

const ViewProducts = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currency, setCurrency] = useState('USD');
  const [searchTerm, setSearchTerm] = useState(""); // For searching by name
  const [minPrice, setMinPrice] = useState("");     // For filtering by minimum price
  const [maxPrice, setMaxPrice] = useState("");     // For filtering by maximum price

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



  const handleCurrencyChange = async (selectedCurrency) => {
    setCurrency(selectedCurrency);

    const updatedProducts = await Promise.all(
      products.map(async (product) => {
        const response = await axios.get(`http://localhost:3002/api/convert-currency`, {
          params: {
            baseCurrency: 'EGP', // Default base currency
            targetCurrency: selectedCurrency,
            amount: product.Price,
          },
        });
        return { ...product, convertedPrice: response.data.convertedAmount };
      })
    );

    setFilteredProducts(updatedProducts);
  };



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

  return (
    <div style={containerStyle}>
      <h2>Available Products</h2>

      <CurrencySelector onCurrencyChange={handleCurrencyChange} />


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
          min="0"
          onChange={(e) => setMinPrice(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          min="0"
          onChange={(e) => setMaxPrice(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <div>
            <div>
                <button onClick={handleSort}>Sort by Rating</button>
            </div>
            {/* <div>
                {responseData && (
                <div className='mt-3'>
                    <h3>Sort Results:</h3>
                    <pre>{JSON.stringify(responseData, null, 2)}</pre>
                </div>
            )}
            </div> */}
        </div>
      </div>

      <div style={productListStyle}>
        {filteredProducts.length === 0 ? (
          <p>No products available.</p>
        ) : (
          filteredProducts.map((product) => (
            <div key={product._id} style={productCardStyle}>
              <img src={product.Picture} alt={product.Name} style={productImageStyle} />
              <h3 style={productTextStyle}>{product.Name}</h3>
              <p>{product.Description || "No description available"}</p>
              <p>
              <strong>Price:</strong> {product.convertedPrice ? product.convertedPrice.toFixed(2) : product.Price.toFixed(2)} {currency}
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
                <strong>Quantity:</strong> {product.Quantity > 0 ? product.Quantity : "Out of stock"}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ViewProducts;
