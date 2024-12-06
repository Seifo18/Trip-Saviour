import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminFinal.css';
import AdminNavigationbar from './AdminNavigationBar';
import { Container, Row, Col, Card, Alert } from 'react-bootstrap';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const AdminFinalProfile = () => {
  const [stats, setStats] = useState({
    total: {
      total: 0,
      tourists: 0,
      tourGuides: 0,
      advertisers: 0,
      sellers: 0,
      tourismGoverners: 0,
    },
    newThisMonth: {
      total: 0,
      tourists: 0,
      tourGuides: 0,
      advertisers: 0,
      sellers: 0,
      tourismGoverners: 0,
    },
  });
  const [products, setProducts] = useState([]);
  const [salesReport, setSalesReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedProductName, setSelectedProductName] = useState(""); // Store the selected product name
  const [filterDate, setFilterDate] = useState(""); // Filter for product date
  const [filterMonth, setFilterMonth] = useState(""); // Filter for product month
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [totalRevenue, setTotalRevenue] = useState(0);
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('http://localhost:3002/user-counts');
        setStats(response.data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    const fetchSalesReport = async () => {
      try {
        const response = await fetch('http://localhost:3002/admin/sales-report');
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch sales report.');
        }

        setSalesReport(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
    fetchSalesReport();
  }, []);

  const chartData = {
    labels: ['Tourists', 'Tour Guides', 'Advertisers', 'Sellers', 'Tourism Governors'],
    datasets: [
      {
        label: 'Users',
        data: [
          stats.total.tourists,
          stats.total.tourGuides,
          stats.total.advertisers,
          stats.total.sellers,
          stats.total.tourismGoverners,
        ],
        backgroundColor: [
          'rgba(93, 222, 194, 0.6)',
          'rgba(173, 216, 230, 0.6)',
          'rgba(144, 238, 144, 0.6)',
          'rgba(255, 182, 193, 0.6)',
          'rgba(255, 223, 186, 0.6)',
        ],
        borderColor: [
          'rgba(93, 222, 194, 1)',
          'rgba(173, 216, 230, 1)',
          'rgba(144, 238, 144, 1)',
          'rgba(255, 182, 193, 1)',
          'rgba(255, 223, 186, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'User Distribution', font: { size: 14 } },
    },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { display: false }, beginAtZero: true },
    },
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
  const renderTable = (data, headers) => (
    <table style={{
      marginTop: "20px",
      width: "100%",
      borderCollapse: "collapse",
      backgroundColor: "#ffffff",
      borderRadius: "8px",
      overflow: "hidden",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)"
    }}>
      <thead style={{ backgroundColor: "#5ddec2", color: "white" }}>
        <tr>
          {headers.map((header, idx) => (
            <th key={idx} style={{
              border: "1px solid #ddd",
              padding: "12px",
              textAlign: "center",
              fontSize: "16px",
              fontWeight: "bold"
            }}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => (
          <tr key={index} style={{
            backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#ffffff",
            transition: "background-color 0.3s"
          }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#e3f2fd"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? "#f9f9f9" : "#ffffff"}>
            {Object.values(row).map((value, idx) => (
              <td key={idx} style={{
                border: "1px solid #ddd",
                padding: "12px",
                fontSize: "14px",
                color: "#333",
                textAlign: "center"
              }}>{value}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <div>
      <AdminNavigationbar />
      <Container className="mt-4">
        <h1 className="text-center mb-3">Admin Dashboard</h1>

        {/* Three Cards Section */}
        <Row className="gy-3">
          <Col md={4}>
            <Card className="text-center" style={{ backgroundColor: '#f7fbfc', color: '#007b83', height: '300px' }}>
              <Card.Body>
                <Card.Title>Total Users</Card.Title>
                <Card.Text className="display-6">{stats.total.total}</Card.Text>
                <ul className="list-unstyled mt-2">
                  <Row>
                    <Col xs={6}>
                      <li style={{ marginBottom: '10px' }}>• Tourists: {stats.total.tourists}</li>
                      <li style={{ marginBottom: '10px' }}>• Tour Guides: {stats.total.tourGuides}</li>
                    </Col>
                    <Col xs={6}>
                      <li style={{ marginBottom: '10px' }}>• Advertisers: {stats.total.advertisers}</li>
                      <li style={{ marginBottom: '10px' }}>• Sellers: {stats.total.sellers}</li>
                      <li style={{ marginBottom: '10px' }}>• Governors: {stats.total.tourismGoverners}</li>
                    </Col>
                  </Row>
                </ul>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="text-center" style={{ backgroundColor: '#fff5e6', color: '#ff8c00', height: '300px' }}>
              <Card.Body>
                <Card.Title>New Users This Month</Card.Title>
                <Card.Text className="display-6">{stats.newThisMonth.total}</Card.Text>
                <ul className="list-unstyled mt-2">
                  <Row>
                    <Col xs={6}>
                      <li style={{ marginBottom: '10px' }}>• Tourists: {stats.newThisMonth.tourists}</li>
                      <li style={{ marginBottom: '10px' }}>• Tour Guides: {stats.newThisMonth.tourGuides}</li>
                    </Col>
                    <Col xs={6}>
                      <li style={{ marginBottom: '10px' }}>• Advertisers: {stats.newThisMonth.advertisers}</li>
                      <li style={{ marginBottom: '10px' }}>• Sellers: {stats.newThisMonth.sellers}</li>
                      <li style={{ marginBottom: '10px' }}>• Governors: {stats.newThisMonth.tourismGoverners}</li>
                    </Col>
                  </Row>
                </ul>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="text-center" style={{ backgroundColor: '#f4f7fc', height: '300px' }}>
              <Card.Body>
                <Bar data={chartData} options={chartOptions} />
              </Card.Body>
            </Card>
          </Col>
        </Row>

      {/* Sales Report Section */}
<div
  style={{
    marginTop: "30px", // Reduced margin for a tighter layout
    padding: "10px", // Reduced padding to decrease height
    backgroundColor: "#f7fbfc",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
  }}
>
  <h2
    className="text-center"
    style={{
      color: "#007b83",
      fontSize: "24px",
      fontWeight: "bold",
      marginBottom: "10px", // Reduced margin for less space below
    }}
  >
    Sales Report
  </h2>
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
    Total Revenue: ${salesReport?.totalCommission || 0}
  </div>
</div>
        <h5 className="mt-4">Itineraries</h5>
        {salesReport?.details?.itineraries?.commissionDetails?.length > 0 ? (
          renderTable(
            salesReport.details.itineraries.commissionDetails.map(({ name, price, appCommission }, idx) => ({
              '#': idx + 1,
              'Itinerary Name': name,
              'Price': `$${price}`,
              'App Commission': `$${appCommission}`,
            })),
            ['#', 'Itinerary Name', 'Price', 'App Commission']
          )
        ) : (
          <Alert variant="info">No itineraries found.</Alert>
        )}

        <h5 className="mt-4">Activities</h5>
        {salesReport?.details?.activities?.commissionDetails?.length > 0 ? (
          renderTable(
            salesReport.details.activities.commissionDetails.map(({ name, price, appCommission }, idx) => ({
              '#': idx + 1,
              'Activity Name': name,
              'Price': `$${price}`,
              'App Commission': `$${appCommission}`,
            })),
            ['#', 'Activity Name', 'Price', 'App Commission']
          )
        ) : (
          <Alert variant="info">No activities found.</Alert>
        )}

        <h5 className="mt-4">Sales from the Gift Shop</h5>
        {salesReport?.details?.products?.commissionDetails?.length > 0 ? (
          renderTable(
            salesReport.details.products.commissionDetails.map(({ name, price, quantity, total }, idx) => ({
              '#': idx + 1,
              'Product Name': name,
              'Price': `$${price}`,
              'Quantity': quantity,
              'Total Revenue': `$${total}`,
            })),
            ['#', 'Product Name', 'Price', 'Quantity', 'Total Revenue']
          )
        ) : (
          <Alert variant="info">No purchased products found.</Alert>
        )}
      </Container>
    </div>
  );
};

export default AdminFinalProfile;
