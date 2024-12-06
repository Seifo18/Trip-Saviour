import React, { useState } from "react";
import axios from "axios";
import { loadStripe } from "@stripe/stripe-js";

export default function BookTransportation() {
  const [formData, setFormData] = useState({ city: "" });
  const [loading, setLoading] = useState(false);
  const [transportationOptions, setTransportationOptions] = useState([]);
  const [bookingMessages, setBookingMessages] = useState({});

  // Handle form input changes
  const handleChange = (e) => {
    setTransportationOptions([]);
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Generate a unique booking ID
  const generateBookingID = () => {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let bookingID = "";
    for (let i = 0; i < 7; i++) {
      bookingID += characters.charAt(
        Math.floor(Math.random() * characters.length)
      );
    }
    return bookingID;
  };

  // Handle booking action
  const handleBookWithWallet = async (transportation) => {
    const user = JSON.parse(localStorage.getItem("user"));
    const username = user ? user.username : null;
    if (!username) {
      alert("You Must Be Signed In To Book Transportation");
      return;
    }
    if (!bookingMessages[transportation.id]) {
      const bookingID = generateBookingID();
      const transportationDetails = {
        company: transportation.company,
        city: transportation.city,
        price: `${transportation.price} USD`,
        bookingId: bookingID,
      };
      try {
        const response = await axios.put(
          "http://localhost:3002/addTransportWithWallet",
          {
            username: username,
            transportationDetails: transportationDetails,
          }
        );

        if (response.status === 200) {
          const result = response.data;
          setBookingMessages((prevMessages) => ({
            ...prevMessages,
            [transportation.id]: `IMPORTANT: Save your booking ID: ${bookingID}`,
          }));
          console.log("Transportation booked successfully:", result);
        } else {
          console.error("Error booking transportation");
        }
      } catch (error) {
        console.error("Error:", error);
      }
    }
  };
  const handleBookingWithCard = async (transportation) => {
    //ht call di 3l payment button
    const user = JSON.parse(localStorage.getItem("user"));
    const username = user ? user.username : null;
    if (!username) {
      alert("You Must Be Signed In To Book Transportation");
      return;
    }
    if (!bookingMessages[transportation.id]) {
      const bookingID = generateBookingID();
      const transportationDetails = {
        name: transportation.company,
        city: transportation.city,
        price: transportation.price,
        bookingId: bookingID,
      };
      try {
        const toBePayedFor = transportationDetails;
        const category = "transportation";
        const currency = "USD";
        const stripe = await loadStripe(
          "pk_test_51QP32KJw0GnOmOhiEcjFRPOQuAaeMvLFua47d32A2oZRpH6RjplhiKrp98clFipprosXFawCqzGEGAYK2OpulYI400jvrMVbHU"
        );
        const body = {
          //need to get as input to the CardPayment component
          category: category,
          products: toBePayedFor,
          currency: currency,
        };
        const headers = {
          "content-Type": "application/json",
        };
        const response = await fetch(
          "http://localhost:3002/create-checkout-session",
          {
            method: "post",
            headers: headers,
            body: JSON.stringify(body),
          }
        );
        const session = await response.json();
        const result = stripe.redirectToCheckout({ sessionId: session.id });
      } catch (error) {
        console.error("Error:", error);
      }
    }
  };
  const handleBookingWithWallet = async (transportation) => {
    const user = JSON.parse(localStorage.getItem("user"));
    const username = user ? user.username : null;
    if (!username) {
      alert("You Must Be Signed In To Book Transportation");
      return;
    }
    if (!bookingMessages[transportation.id]) {
      const bookingID = generateBookingID();
      const transportationDetails = {
        name: transportation.company,
        city: transportation.city,
        price: transportation.price,
        bookingId: bookingID,
      };
      try {
        const response = await axios.put(
          "http://localhost:3002/addTransportWithWallet",
          {
            username,
            transportationDetails,
          }
        );
        if (response.status === 200) {
          alert("Succesfully Booked Transport");
        }
      } catch (err) {
        console.error(err);
      }
    }
  };
  // Simulate fetching data after form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate loading for 2 seconds
    setTimeout(() => {
      const dummyData = [
        { id: 1, type: "Car", company: "City Rides", price: 100 },
        { id: 2, type: "Bus", company: "Shuttle Express", price: 120 },
        { id: 3, type: "Shuttle", company: "Quick Transport", price: 90 },
        { id: 4, type: "Car", company: "Urban Drive", price: 133 },
        { id: 5, type: "Bus", company: "Local Travel", price: 60 },
        { id: 6, type: "Shuttle", company: "Airport Connect", price: 75 },
      ];

      // Update transportation options with the entered city name
      const updatedOptions = dummyData.map((option) => ({
        ...option,
        city: formData.city,
      }));

      setTransportationOptions(updatedOptions);
      setLoading(false);
    }, 2000);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", fontFamily: "Arial" }}>
      <h2>Book Your Transportation</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <label>
          City:
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
            style={{
              margin: "0 10px",
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
        </label>
        <button
          type="submit"
          style={{
            padding: "8px 16px",
            borderRadius: "4px",
            border: "none",
            backgroundColor: "#4CAF50",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </form>

      {loading ? (
        <p style={{ textAlign: "center" }}>Loading transportation options...</p>
      ) : (
        transportationOptions.length > 0 && (
          <div>
            <h3>Available Transportation in {formData.city}</h3>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              {transportationOptions.map((option) => (
                <div
                  key={option.id}
                  style={{
                    border: "1px solid #ccc",
                    borderRadius: "8px",
                    padding: "15px",
                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  <h4>{option.type}</h4>
                  <p>
                    <strong>Company:</strong> {option.company}
                  </p>
                  <p>
                    <strong>City:</strong> {option.city}
                  </p>
                  <p>
                    <strong>Price weekly:</strong> ${option.price} USD
                  </p>
                  <button
                    onClick={() => handleBookingWithCard(option)}
                    style={{
                      padding: "8px 12px",
                      borderRadius: "4px",
                      border: "none",
                      backgroundColor: "#008CBA",
                      color: "#fff",
                      cursor: "pointer",
                    }}
                  >
                    Book With Card Now
                  </button>
                  <button
                    onClick={() => handleBookingWithWallet(option)}
                    style={{
                      padding: "8px 12px",
                      borderRadius: "4px",
                      border: "none",
                      backgroundColor: "#008CBA",
                      color: "#fff",
                      cursor: "pointer",
                    }}
                  >
                    Book With Wallet Now
                  </button>
                  {bookingMessages[option.id] && (
                    <p style={{ color: "red", fontWeight: "bold" }}>
                      {bookingMessages[option.id]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )
      )}
    </div>
  );
}
