// src/components/ShareLink.js
import React, { useState } from 'react';
import axios from 'axios';

const ShareLink = ({ type, id }) => {
    const [shareLink, setShareLink] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    // Generate the shareable link
    const generateLink = async () => {
        try {
            const response = await axios.get(`http://localhost:3002/api/share/${type}/${id}`);
            setShareLink(response.data.link);
            setMessage('Link generated successfully!');
        } catch (error) {
            console.error("Error generating link:", error);
            setMessage('Failed to generate link.');
        }
    };

    // Copy the link to the clipboard
    const copyToClipboard = () => {
        navigator.clipboard.writeText(shareLink);
        setMessage('Link copied to clipboard!');
    };

    // Send the link via email
    const sendEmail = async () => {
        try {
            await axios.post('http://localhost:3002/api/share/email', {
                email,
                link: shareLink,
            });
            setMessage('Email sent successfully!');
        } catch (error) {
            setMessage('Failed to send email.');
        }
    };

    return (
        <div>
            <button onClick={generateLink}>Generate Shareable Link</button>
            {shareLink && (
                <div>
                    <p>{shareLink}</p>
                    <button onClick={copyToClipboard}>Copy Link</button>
                    <input
                        type="email"
                        placeholder="Enter recipient email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <button onClick={sendEmail}>Send via Email</button>
                </div>
            )}
            {message && <p>{message}</p>}
        </div>
    );
};

export default ShareLink;
