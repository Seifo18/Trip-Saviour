import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../styles/TrashButton.css";

function DeleteActivity({ activityNameParam }) {  // Destructure the prop correctly
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleDelete = async (e) => {
    e.preventDefault();
    try {
      // Use activityNameParam directly, no need to set activityName state
      await axios.delete(
        `http://localhost:3002/wael/activities/${activityNameParam}`
      );
      setMessage("Activity deleted successfully.");
    } catch (error) {
      setMessage(
        "Error deleting activity. Please check the name and try again."
      );
    }
    finally{
      console.log(message);
    }
  };

  return (
    <div>
        <button className="TrashButton-button" onClick={handleDelete}>
      <svg
        className="TrashButton-top"
        viewBox="0 0 39 7"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line y1="5" x2="39" y2="5" stroke="white" strokeWidth="4"></line>
        <line
          x1="12"
          y1="1.5"
          x2="26.0357"
          y2="1.5"
          stroke="white"
          strokeWidth="3"
        ></line>
      </svg>
      <svg
        className="TrashButton-bottom"
        viewBox="0 0 33 39"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <mask id="path-1-inside-1_8_19" fill="white">
          <path
            d="M0 0H33V35C33 37.2091 31.2091 39 29 39H4C1.79086 39 0 37.2091 0 35V0Z"
          ></path>
        </mask>
        <path
          d="M0 0H33H0ZM37 35C37 39.4183 33.4183 43 29 43H4C-0.418278 43 -4 39.4183 -4 35H4H29H37ZM4 43C-0.418278 43 -4 39.4183 -4 35V0H4V35V43ZM37 0V35C37 39.4183 33.4183 43 29 43V35V0H37Z"
          fill="white"
          mask="url(#path-1-inside-1_8_19)"
        ></path>
        <path d="M12 6L12 29" stroke="white" strokeWidth="4"></path>
        <path d="M21 6V29" stroke="white" strokeWidth="4"></path>
      </svg>
    </button>
    </div>
  );
}

export default DeleteActivity;
