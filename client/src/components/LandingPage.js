// src/components/LandingPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import backgroundVideo from '../images/23011-332483109_small (1).mp4'; // Ensure this path is correct

const LandingPage = () => {
  const navigate = useNavigate();

  const handleSignup = () => {
    navigate('/register');
  };

  const handleLogin = () => {
    navigate('/select-role');
  };

  const handleActivities = () => {
    navigate('/view-upcoming-activities');
  };

  const handleItineraries = () => {
    navigate('/view-upcoming-itenraries');
  };

  const handleHistoricalPlaces = () => {
    navigate('/view-historicalPlaces');
  };

  return (
    <div style={styles.container}>
      <video
        src={backgroundVideo}
        autoPlay
        loop
        muted
        style={styles.video}
      />

      <nav style={styles.navbar}>
        <button onClick={handleActivities}>Activities</button>
        <button onClick={handleItineraries}>Itineraries</button>
        <button onClick={handleHistoricalPlaces}>Historical Places</button>
      </nav>

      <div style={styles.buttonContainer}>
        <AnimatedButton onClick={handleSignup}>Signup</AnimatedButton>
        <br />
        <br />
        <AnimatedButton onClick={handleLogin}>Login</AnimatedButton>
      </div>
    </div>
  );
};

const styles = {
  container: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    height: '100vh',
    overflow: 'hidden',
  },
  video: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    //zIndex: -1, // Places video behind the content
  },
  navbar: {
    position: 'absolute',
    top: '20px',
    left: '20px',
    zIndex: 1, // Ensures navbar is above the video
    display: 'flex',
    gap: '15px',
  },
  buttonContainer: {
    display: 'flex',
    gap: '20px',
    marginBottom: '30px',
    marginRight: '540px',
    position: 'relative',
    zIndex: 1, // Ensures buttons are above the video
  },
  button: {
    padding: '15px 30px',
    fontSize: '1em',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    backgroundColor: '#808080',
    color: '#fff',
    transition: 'background-color 0.3s, transform 0.3s',
  },
  buttonHover: {
    transform: 'scale(1.1)',
    backgroundColor: '#6c757d',
  },
};

const AnimatedButton = ({ onClick, children }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <button
      onClick={onClick}
      style={{
        ...styles.button,
        ...(isHovered ? styles.buttonHover : {}),
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </button>
  );
};

export default LandingPage;
