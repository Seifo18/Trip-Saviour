import React, { useState } from "react";
import axios from "axios";
import "./flight.css"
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

const fetchFlights = async (
  token,
  origin,
  destination,
  departureDate,
  returnDate,
  adults,
  maxResults = 5
) => {
  const response = await fetch(
    `https://test.api.amadeus.com/v2/shopping/flight-offers?originLocationCode=${origin}&destinationLocationCode=${destination}&departureDate=${departureDate}&returnDate=${returnDate}&adults=${adults}&max=${maxResults}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const data = await response.json();
  return data.data || [];
};

export default function FlightSearch() {
  const [formData, setFormData] = useState({
    origin: "",
    destination: "",
    departureDate: "",
    returnDate: "",
    adults: 1,
  });
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [bookingMessages, setBookingMessages] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const token = await fetchToken();
    const fetchedFlights = await fetchFlights(
      token,
      formData.origin,
      formData.destination,
      formData.departureDate,
      formData.returnDate,
      formData.adults
    );
    setFlights(fetchedFlights);
    setLoading(false);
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

  const handleBook = async (flight) => {
    if (!bookingMessages[flight.id]) {
      const bookingID = generateBookingID();
      const flightDetails = {
        totalPrice: flight.price.grandTotal,
        origin: formData.origin,
        destination: formData.destination,
        departureDate: formData.departureDate,
        returnDate: formData.returnDate,
        bookingId: bookingID,
      };

      try {
        console.log(
          "Username from local storage:",
          localStorage.getItem("username")
        );
        console.log(flightDetails);
        const response = await axios.put("http://localhost:3002/addFlight", {
          username: localStorage.getItem("username").replace(/^"(.*)"$/, "$1"), // Removes extra quotes
          flightDetails: flightDetails,
        });

        if (response.status === 200) {
          const result = response.data;
          setBookingMessages((prevMessages) => ({
            ...prevMessages,
            [flight.id]: `IMPORTANT: Save your booking ID: ${bookingID}`,
          }));
          console.log("Flight booked successfully:", result);
        } else {
          console.error("Error booking flight");
        }
      } catch (error) {
        console.error("Error:", error);
      }
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>
          Origin:
          <input
            type="text"
            name="origin"
            value={formData.origin}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Destination:
          <input
            type="text"
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Departure Date:
          <input
            type="date"
            name="departureDate"
            value={formData.departureDate}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Return Date:
          <input
            type="date"
            name="returnDate"
            value={formData.returnDate}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Adults:
          <input
            type="number"
            name="adults"
            value={formData.adults}
            onChange={handleChange}
            min="1"
            required
          />
        </label>
        <button type="submit">Search Flights</button>
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div>
          {flights.length > 0 ? (
            flights.map((flight, index) => (
              <div 
                key={index}
                
                style={{
                  border: "1px solid black",
                  padding: "10px",
                  margin: "10px 0",
                }}
              >
                <h3>
                  
                  Offer ID: {flight.id} | Source: {flight.source}
                </h3>
                <p>
                  Total Price: {flight.price.grandTotal} {flight.price.currency}
                </p>
                {flight.itineraries.map((itinerary, i) => (
                  <div key={i}>
                    <table
                      border="1"
                      cellPadding="5"
                      style={{ borderCollapse: "collapse", marginTop: "10px" }}
                    >
                      <thead>
                        <tr>
                          <th>Segment</th>
                          <th>Flight Number</th>
                          <th>Departure Time</th>
                          <th>Arrival Time</th>
                        </tr>
                      </thead>
                      <tbody>
                        {itinerary.segments.map((segment, j) => (
                          <tr key={j}>
                            <td>
                              {segment.departure.iataCode} -{" "}
                              {segment.arrival.iataCode}
                            </td>
                            <td>
                              {segment.carrierCode} {segment.number}
                            </td>
                            <td>
                              {new Date(segment.departure.at).toLocaleString()}
                            </td>
                            <td>
                              {new Date(segment.arrival.at).toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
                {flight.travelerPricings.map((traveler, k) => (
                  <p key={k}>
                    Traveler {traveler.travelerId} - {traveler.travelerType}:{" "}
                    {traveler.price.total} {traveler.price.currency}
                  </p>
                ))}
                <button onClick={() => handleBook(flight)}>Book</button>
                {bookingMessages[flight.id] && (
                  <p style={{ color: "red", fontWeight: "bold" }}>
                    {bookingMessages[flight.id]}
                  </p>
                )}
              </div>
            ))
          ) : (
            <p>No flights available</p>
          )}
        </div>
      )}
    </div>
  );
}
