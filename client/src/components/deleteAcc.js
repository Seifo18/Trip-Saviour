import React from 'react';
import axios from 'axios';

const AccountDeletionRequest = () => {
  const handleDeletionRequest = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    const username = user ? user.username : null;

    if (!username) {
      alert("You must be logged in to request account deletion.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3002/request-account-deletion", {
        username,
      });
      alert(response.data.message);
    } catch (error) {
      console.error("Error requesting account deletion:", error);
      alert("Failed to submit account deletion request. Please try again later.");
    }
  };

  return (
    <button onClick={handleDeletionRequest}>
      Request Account Deletion
    </button>
  );
};

export default AccountDeletionRequest;
