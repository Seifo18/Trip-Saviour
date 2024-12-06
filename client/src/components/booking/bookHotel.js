import React, { useState } from "react";
import axios from "axios";

const fetchToken = async () => {
  const response = await fetch(
    "https://test.api.amadeus.com/v1/security/oauth2/token",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "client_credentials",
        client_id: "pHZkVzPZQJhnGM6dewgF6mSVVGirb2VW", // Replace with your actual client_id
        client_secret: "Yv3u6DAkHKsa3cFv", // Replace with your actual client_secret
      }),
    }
  );
  const data = await response.json();
  return data.access_token;
};

const fetchHotelList = async (token, cityCode) => {
  const response = await fetch(
    `https://test.api.amadeus.com/v1/reference-data/locations/hotels/by-city?cityCode=${cityCode}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const data = await response.json();
  return data.data || [];
};

const fetchHotelOffers = async (token, hotelIds, checkInDate, checkOutDate) => {
  const response = await fetch(
    `https://test.api.amadeus.com/v3/shopping/hotel-offers?hotelIds=${hotelIds.join(
      ","
    )}&checkInDate=${checkInDate}&checkOutDate=${checkOutDate}&adults=1`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const data = await response.json();
  return data;
};

export default function HotelSearch() {
  const [formData, setFormData] = useState({
    cityCode: "",
    checkInDate: "",
    checkOutDate: "",
  });
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [bookingMessages, setBookingMessages] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setHotels([]);
    setLoading(true);
    const token = await fetchToken();
    const fetchedHotels = await fetchHotelList(token, formData.cityCode);
    if (!Array.isArray(fetchedHotels)) {
      setLoading(false);
      return;
    }
    const hotelIds = fetchedHotels.slice(0, 20).map((hotel) => hotel.hotelId);
    const data = await fetchHotelOffers(
      token,
      hotelIds,
      formData.checkInDate,
      formData.checkOutDate
    );

    const warnings = (data.warnings || []).reduce((acc, warning) => {
      if (warning.title.includes("NO ROOMS AVAILABLE")) {
        const unavailableHotels = warning.source.parameter
          .split("=")[1]
          .split(",");
        unavailableHotels.forEach((hotelId) => {
          acc[hotelId] = "No rooms available for this hotel.";
        });
      }
      return acc;
    }, {});

    if (data.data) {
      const hotelsWithOffers = data.data.map((hotel) => ({
        ...hotel.hotel,
        offers: hotel.offers || [],
        warning: warnings[hotel.hotel.hotelId] || null,
      }));
      setHotels(hotelsWithOffers);
    }
    setLoading(false);
  };

  const generateBookingID = () => {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let bookingID = "";
    for (let i = 0; i < 6; i++) {
      bookingID += characters.charAt(
        Math.floor(Math.random() * characters.length)
      );
    }
    return bookingID;
  };

  const handleBook = async (hotel, offer) => {
    if (!bookingMessages[offer.id]) {
      const bookingID = generateBookingID();
      // const totalPrice = `${offer.price.total} ${offer.price.currency}`;
      const hotelDetails = {
        totalPrice: `${offer.price.total} ${offer.price.currency}`,
        hotelName: hotel.name,
        location: hotel.cityCode, //e3ml hna
        checkInDate: formData.checkInDate,
        checkOutDate: formData.checkOutDate,
        bookingId: bookingID,
      };

      try {
        console.log(
          "Username from local storage:",
          localStorage.getItem("username")
        );
        console.log(hotelDetails);
        const response = await axios.put("http://localhost:3002/addHotel", {
          username: localStorage.getItem("username").replace(/^"(.*)"$/, "$1"), // Removes extra quotes
          hotelDetails: hotelDetails,
        });

        if (response.status === 200) {
          const result = response.data;
          setBookingMessages((prevMessages) => ({
            ...prevMessages,
            [offer.id]: `IMPORTANT: Save your booking ID: ${bookingID}`,
          }));
          console.log("Flight booked successfully:", result);
        } else {
          console.error("Error booking hotel");
        }
      } catch (error) {
        console.error("Error:", error);
      }
    }
  };

  return (
    <div style={styles.container}>
  <h2 style={styles.header}>Search Hotels</h2>
  <form onSubmit={handleSubmit} style={styles.form}>
    <div style={styles.row}>
      <div style={styles.inputContainer}>
        <label style={styles.label}>City Code:</label>
        <input
          type="text"
          name="cityCode"
          value={formData.cityCode}
          onChange={handleChange}
          required
          style={styles.input}
        />
      </div>
      <div style={styles.inputContainer}>
        <label style={styles.label}>Check-In Date:</label>
        <input
          type="date"
          name="checkInDate"
          value={formData.checkInDate}
          onChange={handleChange}
          required
          style={styles.input}
        />
      </div>
      <div style={styles.inputContainer}>
        <label style={styles.label}>Check-Out Date:</label>
        <input
          type="date"
          name="checkOutDate"
          value={formData.checkOutDate}
          onChange={handleChange}
          required
          style={styles.input}
        />
      </div>
    </div>
    <div style={styles.buttonContainer}>
      <button type="submit" style={styles.button}>
        Search Hotels
      </button>
    </div>
  </form>

      {loading ? (
        <p>Loading...</p>
      ) : hotels.length === 0 ? (
        <p>No offers available.</p>
      ) : (
        hotels.map((hotel, index) => (
          <div
            key={index}
            style={{
              border: "1px solid black",
              padding: "10px",
              margin: "10px 0",
            }}
          >
            <h3>{hotel.name}</h3>
            {hotel.warning ? (
              <p style={{ color: "red" }}>{hotel.warning}</p>
            ) : hotel.offers && hotel.offers.length > 0 ? (
              hotel.offers.map((offer) => (
                <div key={offer.id} style={{ margin: "10px 0" }}>
                  <p>Check-In Date: {offer.checkInDate}</p>
                  <p>Check-Out Date: {offer.checkOutDate}</p>
                  <p>Board Type: {offer.boardType || "N/A"}</p>
                  <p>
                    Total Price: {offer.price.total} {offer.price.currency}
                  </p>
                  <p>Description: {offer.room.description.text}</p>
                  <button onClick={() => handleBook(hotel, offer)}>Book</button>
                  {bookingMessages[offer.id] && (
                    <span
                      style={{
                        color: "red",
                        marginLeft: "10px",
                        fontWeight: "bold",
                      }}
                    >
                      {bookingMessages[offer.id]}
                    </span>
                  )}
                </div>
              ))
            ) : (
              <p>No offers available for this hotel.</p>
            )}
          </div>
        ))
      )}
    </div>
  );
}
const styles = {
  container: {
    width: "90%",
    margin: "50px auto",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
    backgroundColor: "#ffffff",
  },
  header: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#2c3e50",
    fontSize: "24px",
    fontWeight: "bold",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    gap: "20px",
  },
  inputContainer: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },
  label: {
    fontWeight: "bold",
    marginBottom: "8px",
    color: "#2c3e50",
  },
  input: {
    padding: "10px",
    borderRadius: "4px",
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
    padding: "10px 20px",
    fontSize: "16px",
    fontWeight: "bold",
    color: "#ffffff",
    backgroundColor: "#5ddec2",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
};
