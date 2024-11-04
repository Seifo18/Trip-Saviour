import React, { useState } from 'react';
import axios from 'axios';

const FileComplaint = () => {
    const [Title, setTitle] = useState('');
    const [Body, setBody] = useState('');
    const [Date, setDate] = useState('');

    // Retrieve the username from local storage
    const tourist = JSON.parse(localStorage.getItem('user'));
    const username = tourist ? tourist.username : ''; // Adjust according to how you store the username

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:3002/complaints', {
                Title,
                Body,
                Date,
                TouristUsername: username, // Add username to the payload
            });
            alert(response.data.message);
            setTitle('');
            setBody('');
            setDate('');
        } catch (error) {
            console.error("Error filing complaint:", error);
            alert('Error filling complaint');
        }
    };

    return (
        <div>
            <h2>File a Complaint</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title</label>
                    <input
                        type="text"
                        value={Title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Problem</label>
                    <textarea
                        value={Body}
                        onChange={(e) => setBody(e.target.value)}
                        required
                    ></textarea>
                </div>
                <div>
                    <label>Date</label>
                    <input
                        type="date"
                        value={Date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Submit Complaint</button>
            </form>
        </div>
    );
};

export default FileComplaint;
