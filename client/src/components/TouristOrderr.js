import React, { useState, useEffect } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";

const TouristOrderr = () => {
  const location = useLocation();
  const [currentOrders, setCurrentOrders] = useState([]);
  const [pastOrders, setPastOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null); // For viewing details
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const touristId = location.state?.id;

  useEffect(() => {
    if (!touristId) {
      setError("No Tourist ID provided.");
      setLoading(false);
      return;
    }
    fetchOrders();
  }, [touristId]); // Ensure it refetches when touristId changes
  const handleCancelOrder = async (orderId) => {
    try {
      // Retrieve the user from localStorage
      const user = JSON.parse(localStorage.getItem("user"));
      const username = user ? user.username : null;

      if (!username) {
        alert(
          "You must be logged in to perform this action. Please log in first."
        );
        return;
      }

      // Send a request to cancel the order
      const response = await axios.put(
        `http://localhost:3002/tourist/cancel-order`,
        { orderId, username }
      );

      if (response.status === 200) {
        // Remove the canceled order from currentOrders
        const newCurrentOrders = currentOrders.filter(
          (order) => order._id !== orderId
        );
        setCurrentOrders(newCurrentOrders);

        alert("Order canceled successfully.");
      } else {
        alert("Failed to cancel the order. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred while canceling the order.");
    }
  };

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const [currentRes, pastRes] = await Promise.all([
        //     axios.get(`http://localhost:3002/touristOrders/${touristId}`),
        axios.get(`http://localhost:3002/touristCurrentOrders/${touristId}`),
        axios.get(`http://localhost:3002/touristPastOrders/${touristId}`),
      ]);

      // console.log("All Orders Response:", allOrdersRes.data);
      console.log("Current Orders Response:", currentRes.data);
      console.log("Past Orders Response:", pastRes.data);

      setCurrentOrders(currentRes.data); // Set current orders
      setPastOrders(pastRes.data); // Set past orders

      setLoading(false);
    } catch (error) {
      console.error("Error fetching orders:", error);
      setLoading(false);
    }
  };

  const viewOrderDetails = async (orderId) => {
    try {
      const response = await axios.get(
        `http://localhost:3002/touristOrderDetails/${touristId}`,
        {
          params: { orderId: orderId }, // Pass orderId via query params
        }
      );
      setSelectedOrder(response.data); // Show details in a modal or separate section
    } catch (error) {
      console.error("Error fetching order details:", error);
    }
  };

  return (
    <>
      <style>{`
        /* For order cards */
        .order-card {
          border: 1px solid #ccc;
          padding: 10px;
          margin-bottom: 10px;
          background-color: #f9f9f9;
        }
        /* For modal */
        .order-details-modal {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background-color: white;
          padding: 20px;
          border: 1px solid #ccc;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
          width: 80%;
          max-width: 600px;
        }
        .order-details-modal ul {
          list-style-type: none;
          padding: 0;
        }
        button {
          padding: 8px 16px;
          background-color: #007bff;
          color: white;
          border: none;
          cursor: pointer;
        }
        button:hover {
          background-color: #0056b3;
        }
      `}</style>
      <div className="tourist-orders">
        <h1>Your Orders</h1>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div>
            <section>
              <h2>Current Orders</h2>
              {currentOrders.length > 0 ? (
                currentOrders.map((order) => (
                  <div key={order._id} className="order-card">
                    <p>
                      <strong>Order ID:</strong> {order._id}
                    </p>
                    <p>
                      <strong>ETA:</strong> {order.ETA}
                    </p>
                    <p>
                      <strong>Status:</strong> {order.status}
                    </p>
                    <ul>
                      {order.order.map((item, index) => (
                        <li key={index}>
                          <p>
                            <strong>Product:</strong> {item.product.Name}
                          </p>
                          <p>
                            <strong>Quantity:</strong> {item.quantity}
                          </p>
                        </li>
                      ))}
                    </ul>
                    <button onClick={() => viewOrderDetails(order._id)}>
                      View Details
                    </button>
                    <button onClick={() => handleCancelOrder(order._id)}>
                      Cancel Order
                    </button>
                  </div>
                ))
              ) : (
                <p>No current orders.</p>
              )}
            </section>
            <section>
              <h2>Past Orders</h2>
              {pastOrders.length > 0 ? (
                pastOrders.map((order) => (
                  <div key={order._id} className="order-card">
                    <p>
                      <strong>Order ID:</strong> {order._id}
                    </p>
                    <p>
                      <strong>ETA:</strong> {order.ETA}
                    </p>
                    <p>
                      <strong>Status:</strong> {order.status}
                    </p>
                    <ul>
                      {order.order.map((item, index) => (
                        <li key={index}>
                          <p>
                            <strong>Product:</strong> {item.product.Name}
                          </p>
                          <p>
                            <strong>Quantity:</strong> {item.quantity}
                          </p>
                        </li>
                      ))}
                    </ul>
                    <button onClick={() => viewOrderDetails(order._id)}>
                      View Details
                    </button>
                  </div>
                ))
              ) : (
                <p>No past orders.</p>
              )}
            </section>
          </div>
        )}

        {selectedOrder && (
          <div className="order-details-modal">
            <h2>Order Details</h2>
            <p>
              <strong>Order ID:</strong> {selectedOrder._id}
            </p>
            <p>
              <strong>Total Price:</strong> {selectedOrder.totalPrice}
            </p>
            <p>
              <strong>ETA:</strong> {selectedOrder.ETA}
            </p>
            <p>
              <strong>Status:</strong> {selectedOrder.status}
            </p>
            <ul>
              {selectedOrder.order.map((item) => (
                <li key={item.product._id}>
                  <p>
                    <strong>Product:</strong> {item.product.Name}
                  </p>
                  <p>
                    <strong>Quantity:</strong> {item.quantity}
                  </p>
                </li>
              ))}
            </ul>
            <button onClick={() => setSelectedOrder(null)}>Close</button>
          </div>
        )}
      </div>
    </>
  );
};

export default TouristOrderr;
