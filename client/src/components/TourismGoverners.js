import React, { useState } from 'react';
import axios from 'axios';

const TourismGoverner = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Example of sending the data to an API
        try {
            const response = await axios.post('http://localhost:3002/createTourismGoverner', {
                Username: username,
                Password: password
            });
            console.log('TourismGoverner created:', response);
            // Clear the input fields after a successful request
            setUsername('');
            setPassword('');
        } catch (error) {
            console.error('Error creating TourismGoverner:', error);
        }
    };

    return (
        <div className='container'>
            <div className='row'>
                <div className='col-12'>
                    <div className='card mt-3 p-3'>
                        <h2>Create New TourismGoverner</h2>
                        <form onSubmit={handleSubmit}>
                            <div className='form-group'>
                                <label htmlFor='username'>Username</label>
                                <input
                                    type='text'
                                    className='form-control'
                                    id='username'
                                    placeholder='Enter username'
                                    value={username} // bind to state
                                    onChange={(e) => setUsername(e.target.value)} // handle input change
                                    required
                                />
                            </div>
                            <div className='form-group'>
                                <label htmlFor='password'>Password</label>
                                <input
                                    type='password'
                                    className='form-control'
                                    id='password'
                                    placeholder='Enter password'
                                    value={password} // bind to state
                                    onChange={(e) => setPassword(e.target.value)} // handle input change
                                    required
                                />
                            </div>
                            <button type='submit' className='btn btn-success mt-3'>
                                Submit
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TourismGoverner;
