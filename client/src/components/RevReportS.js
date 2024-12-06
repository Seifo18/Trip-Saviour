import React, { useState, useEffect } from "react";
import { Table, Container, Spinner, Alert, Form, Button, Dropdown } from "react-bootstrap";
import SellerNavigationBar from "./SellerNavBar"; // Include the Admin Navigation Bar

const SalesReportS = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loggedInUsername, setLoggedInUsername] = useState("");
  const [selectedProductName, setSelectedProductName] = useState(""); // Store the selected product name
  const [filterDate, setFilterDate] = useState(""); // Filter for product date
  const [filterMonth, setFilterMonth] = useState(""); // Filter for product month

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user")); // Parse the user object
    const username = user?.username || ""; // Extract the username

    if (!username) {
      setError("Username is not provided. Please log in again.");
    } else {
      setLoggedInUsername(username);
      fetchSalesReport(username);
    }
  }, []);

  const fetchSalesReport = async (username) => {
    setLoading(true);
    setError("");

    try {
      // Fetch sales report using the logged-in username
      const response = await fetch(
        `http://localhost:3002/sales-reportS?sellerUsername=${username}`
      );

      if (response.ok) {
        const data = await response.json();
        console.log(data); // Log the response in the console

        // Ensure that the date is valid and handle invalid dates
        const validProducts = data.products.map((product) => {
          if (product.date && new Date(product.date).toString() === "Invalid Date") {
            product.date = null; // Set invalid date to null
          }
          return product;
        });

        setProducts(validProducts);
        setTotalRevenue(Number(data.totalRevenue) || 0);
        setFilteredProducts(validProducts); // Initially set filtered products to all products
      } else {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to fetch sales report.");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Apply filters based on the entered values
  const applyFilters = () => {
    let filtered = [...products];

    // Filter based on product name
    if (selectedProductName) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(selectedProductName.toLowerCase())
      );
    }

    // Filter based on date
    if (filterDate) {
      filtered = filtered.filter(
        (product) => product.date && product.date.includes(filterDate)
      );
    }

    // Filter based on month
    if (filterMonth) {
      filtered = filtered.filter((product) => {
        const productMonth = new Date(product.date).getMonth() + 1; // Month is zero-indexed
        return productMonth === parseInt(filterMonth);
      });
    }

    setFilteredProducts(filtered);
    calculateTotalRevenue(filtered);
  };

  // Calculate total revenue based on filtered products
  const calculateTotalRevenue = (filtered) => {
    const revenue = filtered.reduce(
      (total, item) => total + (item.totalRevenue || 0),
      0
    );
    setTotalRevenue(revenue);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    if (name === "date") setFilterDate(value);
    if (name === "month") setFilterMonth(value);
  };

  const handleProductNameSelect = (name) => {
    setSelectedProductName(name);
    applyFilters(); // Reapply filters after selection
  };

  if (loading) {
    return (
      <Spinner
        animation="border"
        role="status"
        className="d-block mx-auto mt-5"
      />
    );
  }

  if (error) {
    return <Alert variant="danger" className="mt-5">{error}</Alert>;
  }

  return (
    <div>
      <SellerNavigationBar />
      <Container className="mt-10" style={{marginTop:"100px"}}>
      <div
    style={{
      textAlign: "center",
      backgroundColor: "#e3f8f4",
      padding: "10px", // Reduced padding for a tighter design
      borderRadius: "8px",
      fontSize: "18px", // Slightly smaller font
      fontWeight: "bold",
      color: "#005f55",
      marginBottom: "20px", // Reduced margin for less spacing below
    }}
  >
    Total Revenue: ${totalRevenue.toFixed(2)}
  </div>
      

        {/* Filter Inputs */}
        <Form className="mb-4">
          <Form.Group controlId="filterDate">
            <Form.Label>Date</Form.Label>
            <Form.Control
              type="text"
              name="date"
              value={filterDate}
              onChange={handleFilterChange}
              placeholder="Filter by exact date (YYYY-MM-DD)"
            />
          </Form.Group>

          <Form.Group controlId="filterMonth">
            <Form.Label>Month</Form.Label>
            <Form.Control
              type="number"
              name="month"
              value={filterMonth}
              onChange={handleFilterChange}
              placeholder="Filter by month (1-12)"
            />
          </Form.Group>

          {/* Apply Filters Button */}
          <Button onClick={applyFilters} variant="primary">
            Apply Filters
          </Button>
        </Form>

        {/* Table with Styled Rows and Hover Effect */}
        {filteredProducts.length > 0 ? (
          <table style={{
            marginTop: "50px",
            width: "100%",
            borderCollapse: "collapse",
            backgroundColor: "#ffffff",
            borderRadius: "8px",
            overflow: "hidden",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)"
          }}>
            <thead style={{ backgroundColor: "#5ddec2", color: "white" }}>
              <tr>
                <th style={{
              border: "1px solid #ddd",
              padding: "4px 12px",
              textAlign: "center",
              fontSize: "16px",
              fontWeight: "bold"
            }}>
                  # 
                </th>
                <th style={{
                   border: "1px solid #ddd",
                   padding: "4px 12px",
                   textAlign: "center",
                   fontSize: "16px",
                   fontWeight: "bold",
                   display: "flex", // Enable flexbox for better alignment
                   justifyContent: "center", // Center-align the content
                   alignItems: "center", // Vertically center the content
                   gap: "5px", // Add space between the text and the dropdown icon
                }}>
                  Product Name
                
                  {/* Dropdown Icon for Product Name */}
<Dropdown style={{ marginLeft: "5px" }}>
  <Dropdown.Toggle 
    variant="link" 
    id="dropdown-basic"
    style={{
      fontSize: "19px",  // Increase the size of the icon
      color: "#ffffff",  // Set the color to white
      border: "none",    // Remove border
      backgroundColor: "transparent", // Make the background transparent
    }}
  >
  </Dropdown.Toggle>
  <Dropdown.Menu>
  {Array.from(new Set(products.map(product => product.name))) // Remove duplicates by product name
      .map((productName, index) => {
        // Find the product by name
        const product = products.find(p => p.name === productName);
        return (
          <Dropdown.Item 
            key={product._id} 
            onClick={() => handleProductNameSelect(product.name)}
          >
            {product.name}
            </Dropdown.Item>
        );
      })
    }
  </Dropdown.Menu>
</Dropdown>
                </th>
                <th style={{
                  border: "1px solid #ddd",
                  padding: "4px 12px",
                  textAlign: "center",
                  fontSize: "16px",
                  fontWeight: "bold"
                }}>Price</th>
                <th style={{
                  border: "1px solid #ddd",
                  padding: "4px 12px",
                  textAlign: "center",
                  fontSize: "16px",
                  fontWeight: "bold"
                }}>Quantity</th>
                <th style={{
                  border: "1px solid #ddd",
                  padding: "4px 12px",
                  textAlign: "center",
                  fontSize: "16px",
                  fontWeight: "bold"
                }}>Date</th>
                <th style={{
                  border: "1px solid #ddd",
                  padding: "4px 12px",
                  textAlign: "center",
                  fontSize: "16px",
                  fontWeight: "bold"
                }}>Total Revenue</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product, index) => (
                <tr 
                  key={index} 
                  style={{
                    backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                    transition: "background-color 0.3s"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#e3f2fd"} // Hover effect
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? "#f9f9f9" : "#ffffff"} // Reset hover effect
                >
                  <td style={{
                    border: "1px solid #ddd",
                    padding: "12px",
                    textAlign: "center",
                    fontSize: "14px",
                    color: "#333"
                  }}>{index + 1}</td>
                  <td style={{
                    border: "1px solid #ddd",
                    padding: "12px",
                    fontSize: "14px",
                    color: "#333"
                  }}>{product.name}</td>
                  <td style={{
                    border: "1px solid #ddd",
                    padding: "12px",
                    fontSize: "14px",
                    color: "#333"
                  }}>${product.price}</td>
                  <td style={{
                    border: "1px solid #ddd",
                    padding: "12px",
                    fontSize: "14px",
                    color: "#333"
                  }}>{product.quantity}</td>
                  <td style={{
                    border: "1px solid #ddd",
                    padding: "12px",
                    fontSize: "14px",
                    color: "#333"
                  }}>{product.date ? new Date(product.date).toLocaleDateString() : "Date not available"}</td>
                  <td style={{
                    border: "1px solid #ddd",
                    padding: "12px",
                    fontSize: "14px",
                    color: "#333"
                  }}>${product.totalRevenue ? product.totalRevenue.toFixed(2) : "0.00"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <Alert variant="info">No products found.</Alert>
        )}
      </Container>
    </div>
  );
};

export default SalesReportS;
