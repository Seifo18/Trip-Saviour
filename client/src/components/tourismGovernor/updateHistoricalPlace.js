// import React, { useState } from "react";
// import axios from "axios";

// const UpdateHistoricalPlace = ({ place, onUpdateSuccess }) => {
//   const [isUpdating, setIsUpdating] = useState(false);
//   const [updatedData, setUpdatedData] = useState({
//     description: place.description,
//     pictures: place.pictures.join(", "), // Convert array to comma-separated string
//     location: place.location,
//     openingHours: place.openingHours,
//     ticketPrices: place.ticketPrices,
//   });
//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     setUpdatedData({ ...updatedData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     try {
//       const response = await axios.put(
//         "http://localhost:3002/tourismGovernor/updateHistoricalPlace",
//         {
//           name: place.name, // Name is the key to find the historical place in the backend
//           description: updatedData.description,
//           pictures: updatedData.pictures.split(",").map((pic) => pic.trim()), // Convert string to array
//           location: updatedData.location,
//           openingHours: updatedData.openingHours,
//           ticketPrices: updatedData.ticketPrices,
//         }
//       );
//       onUpdateSuccess(response.data); // Pass updated data back to parent component
//       setIsUpdating(false); // Hide the form after update
//     } catch (err) {
//       setError("Error updating historical place");
//     }
//   };

//   return (
//     <div>
//       {!isUpdating ? (
//         <button onClick={() => setIsUpdating(true)}>Update</button>
//       ) : (
//         <form onSubmit={handleSubmit}>
//           <div>
//             <label>Description: </label>
//             <input
//               type="text"
//               name="description"
//               value={updatedData.description}
//               onChange={handleChange}
//             />
//           </div>
//           <div>
//             <label>Pictures (comma-separated URLs): </label>
//             <input
//               type="text"
//               name="pictures"
//               value={updatedData.pictures}
//               onChange={handleChange}
//             />
//           </div>
//           <div>
//             <label>Location: </label>
//             <input
//               type="text"
//               name="location"
//               value={updatedData.location}
//               onChange={handleChange}
//             />
//           </div>
//           <div>
//             <label>Opening Hours: </label>
//             <input
//               type="text"
//               name="openingHours"
//               value={updatedData.openingHours}
//               onChange={handleChange}
//             />
//           </div>
//           <div>
//             <label>Ticket Prices: </label>
//             <input
//               type="text"
//               name="ticketPrices"
//               value={updatedData.ticketPrices}
//               onChange={handleChange}
//             />
//           </div>
//           <button type="submit">Submit Changes</button>
//           <button type="button" onClick={() => setIsUpdating(false)}>
//             Cancel
//           </button>
//           {error && <p style={{ color: "red" }}>{error}</p>}
//         </form>
//       )}
//     </div>
//   );
// };

// export default UpdateHistoricalPlace;
import React, { useState } from "react";
import axios from "axios";

const UpdateHistoricalPlace = ({ place, onUpdateSuccess }) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [updatedData, setUpdatedData] = useState({
    description: place.description,
    pictures: place.pictures.join(", "), // Convert array to comma-separated string
    location: place.location,
    openingHours: place.openingHours,
    entryFeeForeign: place.entryFeeForeign || 250,
    entryFeeNative: place.entryFeeNative || 200,
    entryFeeStudent: place.entryFeeStudent || 150,
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setUpdatedData({ ...updatedData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await axios.put(
        "http://localhost:3002/tourismGovernor/updateHistoricalPlace",
        {
          name: place.name, // Use name to find the historical place
          description: updatedData.description,
          pictures: updatedData.pictures.split(",").map((pic) => pic.trim()), // Convert string to array
          location: updatedData.location,
          openingHours: updatedData.openingHours,
          entryFeeForeign: updatedData.entryFeeForeign,
          entryFeeNative: updatedData.entryFeeNative,
          entryFeeStudent: updatedData.entryFeeStudent,
        }
      );
      onUpdateSuccess(response.data); // Pass updated data back to parent component
      setIsUpdating(false); // Hide the form after update
    } catch (err) {
      setError("Error updating historical place");
    }
  };

  return (
    <div>
      {!isUpdating ? (
        <button onClick={() => setIsUpdating(true)}>Update</button>
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            <label>Description: </label>
            <input
              type="text"
              name="description"
              value={updatedData.description}
              onChange={handleChange}
            />
          </div>
          <div>
            <label>Pictures (comma-separated URLs): </label>
            <input
              type="text"
              name="pictures"
              value={updatedData.pictures}
              onChange={handleChange}
            />
          </div>
          <div>
            <label>Location: </label>
            <input
              type="text"
              name="location"
              value={updatedData.location}
              onChange={handleChange}
            />
          </div>
          <div>
            <label>Opening Hours: </label>
            <input
              type="text"
              name="openingHours"
              value={updatedData.openingHours}
              onChange={handleChange}
            />
          </div>
          <div>
            <label>Entry Fee (Foreign): </label>
            <input
              type="number"
              name="entryFeeForeign"
              value={updatedData.entryFeeForeign}
              onChange={handleChange}
            />
          </div>
          <div>
            <label>Entry Fee (Native): </label>
            <input
              type="number"
              name="entryFeeNative"
              value={updatedData.entryFeeNative}
              onChange={handleChange}
            />
          </div>
          <div>
            <label>Entry Fee (Student): </label>
            <input
              type="number"
              name="entryFeeStudent"
              value={updatedData.entryFeeStudent}
              onChange={handleChange}
            />
          </div>
          <button type="submit">Submit Changes</button>
          <button type="button" onClick={() => setIsUpdating(false)}>
            Cancel
          </button>
          {error && <p style={{ color: "red" }}>{error}</p>}
        </form>
      )}
    </div>
  );
};

export default UpdateHistoricalPlace;
