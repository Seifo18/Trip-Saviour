import React, { useState, useEffect } from "react";
import { Table, Container, Spinner, Alert, Form, Button } from "react-bootstrap";

const SalesReportS = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loggedInUsername, setLoggedInUsername] = useState("");

  const [filterName, setFilterName] = useState(""); // Filter for product name
  const [filterDate, setFilterDate] = useState(""); // Filter for product date
  const [filterMonth, setFilterMonth] = useState(""); // Filter for product month

  // Fetch the logged-in user and username from localStorage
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

    if (filterName) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(filterName.toLowerCase())
      );
    }

    if (filterDate) {
      filtered = filtered.filter(
        (product) => product.date && product.date.includes(filterDate)
      );
    }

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
    if (name === "name") setFilterName(value);
    if (name === "date") setFilterDate(value);
    if (name === "month") setFilterMonth(value);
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
    <Container className="mt-5">
      <h1 className="text-center mb-4">Sales Report</h1>
      <p>Logged in as: <strong>{loggedInUsername}</strong></p> {/* Display the username */}
      <h3>Total Revenue: ${totalRevenue.toFixed(2)}</h3>

      {/* Filter Inputs */}
      <Form className="mb-4">
        <Form.Group controlId="filterName">
          <Form.Label>Product Name</Form.Label>
          <Form.Control
            type="text"
            name="name"
            value={filterName}
            onChange={handleFilterChange}
            placeholder="Filter by product name"
          />
        </Form.Group>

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

      {filteredProducts.length > 0 ? (
        <Table striped bordered hover className="mt-3">
          <thead>
            <tr>
              <th>#</th>
              <th>Product Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Date</th>
              <th>Total Revenue</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{product.name}</td>
                <td>${product.price}</td>
                <td>{product.quantity}</td>
                <td>
  {product.date ? new Date(product.date).toLocaleDateString() : "Date not available"}
</td>
                <td>${product.totalRevenue ? product.totalRevenue.toFixed(2) : '0.00'}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <Alert variant="info">No products found.</Alert>
      )}
    </Container>
  );
};

export default SalesReportS;
