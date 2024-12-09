import React, { useState } from "react";
import axios from "axios";

export default function BookTransportation() {
  const [formData, setFormData] = useState({ city: "" });
  const [loading, setLoading] = useState(false);
  const [transportationOptions, setTransportationOptions] = useState([]);
  const [bookingMessages, setBookingMessages] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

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

  const handleBook = (transportId) => {
    if (!bookingMessages[transportId]) {
      const bookingID = generateBookingID();
      setBookingMessages((prevMessages) => ({
        ...prevMessages,
        [transportId]: `IMPORTANT: Save your booking ID: ${bookingID}`,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const dummyData = [
        { id: 1, type: "Car", company: "City Rides", price: "100" },
        { id: 2, type: "Bus", company: "Shuttle Express", price: "120" },
        { id: 3, type: "Shuttle", company: "Quick Transport", price: "90" },
        { id: 4, type: "Car", company: "Urban Drive", price: "133" },
        { id: 5, type: "Bus", company: "Local Travel", price: "60" },
        { id: 6, type: "Shuttle", company: "Airport Connect", price: "75" },
      ];

      const updatedOptions = dummyData.map((option) => ({
        ...option,
        city: formData.city,
      }));

      setTransportationOptions(updatedOptions);
      setLoading(false);
    }, 2000);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Book Your Transportation</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputContainer}>
          <label style={styles.label}>City:</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>
        <div style={styles.buttonContainer}>
          <button type="submit" style={styles.button}>
            Search Transportation
          </button>
        </div>
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : transportationOptions.length === 0 ? (
        <p>No options available.</p>
      ) : (
        transportationOptions.map((option) => (
          <div key={option.id} style={styles.card}>
            <div style={styles.cardHeader}>
              <h3 style={styles.ticketTitle}>{option.type}</h3>
              <p style={styles.cityCode}>City: {formData.city}</p>
            </div>
            <div style={styles.cardBody}>
              <div style={styles.detailsRow}>
                <span style={styles.detailLabel}>Company:</span>
                <span style={styles.detailValue}>{option.company}</span>
              </div>
              <div style={styles.detailsRow}>
                <span style={styles.detailLabel}>Price:</span>
                <span style={styles.price}>${option.price} USD</span>
              </div>
              <div style={styles.bookButtonContainer}>
                <button
                  style={styles.bookButton}
                  onClick={() => handleBook(option.id)}
                >
                  Book Now
                </button>
                {bookingMessages[option.id] && (
                  <p style={styles.bookingMessage}>
                    {bookingMessages[option.id]}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  container: {
    width: "80%",
    margin: "50px auto",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    backgroundColor: "#ffffff",
  },
  header: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#2c3e50",
    fontSize: "26px",
    fontWeight: "bold",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    marginBottom: "20px",
  },
  inputContainer: {
    display: "flex",
    flexDirection: "column",
    marginBottom: "15px",
  },
  label: {
    fontWeight: "bold",
    marginBottom: "8px",
    color: "#2c3e50",
  },
  input: {
    padding: "12px",
    borderRadius: "5px",
    border: "1px solid #bdc3c7",
    fontSize: "16px",
    outline: "none",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    transition: "border-color 0.3s",
  },
  buttonContainer: {
    textAlign: "center",
  },
  button: {
    padding: "12px 24px",
    fontSize: "16px",
    fontWeight: "bold",
    color: "#ffffff",
    backgroundColor: "#5ddec2",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
  card: {
    display: "flex",
    flexDirection: "column",
    border: "1px solid #ddd",
    borderRadius: "8px",
    margin: "20px auto",
    padding: "20px",
    maxWidth: "700px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    backgroundColor: "#fff",
    fontFamily: "'Roboto', sans-serif",
  },
  cardHeader: {
    borderBottom: "1px solid #ddd",
    marginBottom: "15px",
    paddingBottom: "10px",
  },
  ticketTitle: {
    fontSize: "22px",
    fontWeight: "bold",
    color: "#2c3e50",
    margin: 0,
  },
  cityCode: {
    fontSize: "14px",
    color: "#7f8c8d",
  },
  cardBody: {
    display: "flex",
    flexDirection: "column",
  },
  detailsRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "12px",
  },
  detailLabel: {
    fontWeight: "bold",
    color: "#2c3e50",
  },
  detailValue: {
    color: "#34495e",
  },
  price: {
    color: "#e74c3c",
    fontWeight: "bold",
    fontSize: "18px",
  },
  bookButtonContainer: {
    textAlign: "center",
    marginTop: "20px",
  },
  bookButton: {
    padding: "12px 24px",
    fontSize: "16px",
    fontWeight: "bold",
    color: "#ffffff",
    backgroundColor: "#5ddec2",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
  bookingMessage: {
    marginTop: "10px",
    color: "#e74c3c",
    fontWeight: "bold",
    textAlign: "center",
  },
  noOffersText: {
    color: "#95a5a6",
    fontStyle: "italic",
    textAlign: "center",
  },
};
