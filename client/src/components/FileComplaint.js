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
        <div style={styles.container}>
      <h1 className='title text-start mb-4' style={styles.header}>File a Complaint</h1>
      <div style={styles.formContainer}>
          <form className='form' onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label>
              <input
              //                 required
                type="text"
                id="username"
                name="username"
                className='input'
                placeholder=''
                value={Title}
                onChange={(e) => setTitle(e.target.value)}
                required
                style={styles.input}
                />
              <span className='span'>Title</span>
              </label>
            </div>

            <div style={styles.inputGroup}>
              <label>
              <input             
                className='input'
                placeholder=''
                value={Body}
                onChange={(e) => setBody(e.target.value)}
                required
                style={styles.input}
              />
              <span className='span'>Problem</span>
              </label>
            </div>

            <div style={styles.inputGroup}>
              <label>
              <input
                type="date"
                value={Date}
                onChange={(e) => setDate(e.target.value)}
                name="password"
                className='input'
                placeholder=''
                required
                style={styles.input}
              />
                <span className='span'>Date</span>
                </label>
            </div>
            <button type="submit" style={styles.submitButton}>Submit</button>
          </form>
      </div>
    </div>
        // <div className="w-50">
        //     <h2>File a Complaint</h2>
        //     <form onSubmit={handleSubmit}>
        //         <div>
        //             <label>Title</label>
        //             <input
        //                 type="text"
        //                 value={Title}
        //                 onChange={(e) => setTitle(e.target.value)}
        //                 required
        //             />
        //         </div>
        //         <div>
        //             <label>Problem</label>
        //             <textarea
        //                 value={Body}
        //                 onChange={(e) => setBody(e.target.value)}
        //                 required
        //             ></textarea>
        //         </div>
        //         <div>
        //             <label>Date</label>
        //             <input
        //                 type="date"
        //                 value={Date}
        //                 onChange={(e) => setDate(e.target.value)}
        //                 required
        //             />
        //         </div>
        //         <button type="submit">Submit Complaint</button>
        //     </form>
        // </div>
    );
};

const styles = {
    container: {
      width: '35vw',
      margin: '0 auto',
      padding: '20px',
      backgroundColor: '#f9f9f988',
      border: '1px solid #fff',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    },
    header: {
      textAlign: 'center',
      marginBottom: '20px',
    },
    formContainer: {
      display: 'flex',
      flexDirection: 'column',
    },
    label: {
      marginBottom: '5px',
      fontWeight: 'bold',
      color: '#444',
  
    },
    select: {
      marginBottom: '15px',
      padding: '10px',
      borderRadius: '5px',
      border: '1px dashed #ccc',
    },
    button: {
      padding: '10px 20px',
      backgroundColor: '#007bff',
      color: '#fff',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      marginBottom: '20px',
      transition: 'background-color 0.3s',
    },
    buttonHover: {
      backgroundColor: '#0056b3',
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      marginTop: '20px',
    },
    inputGroup: {
      marginBottom: '15px',
    },
    input: {
      padding: '10px',
      borderRadius: '5px',
      border: '1px dashed #ccc',
      width: '100%',
    },
    submitButton: {
      padding: '10px 20px',
      backgroundColor: '#5ddec2',
      color: '#fff',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      transition: 'background-color 0.3s',
    },
  };

export default FileComplaint;
