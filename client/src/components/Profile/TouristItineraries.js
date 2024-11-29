import React from "react";
import "./Tourist.css";

const TouristItinerary = () => {
  return (
    <div className="itinerary-container">
      {/* Header Section */}
      <header className="header">
        <img
          src="your-paris-image.jpg"
          alt="Paris"
          className="header-image"
        />
        <div className="header-overlay">
          <h1 className="header-title">Paris</h1>
          <p className="header-date">July 17</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="content">
        <section className="itinerary-section">
          <h2 className="section-title">Itinerary</h2>
          <div className="day-plan">
            <h3>Saturday, July 17</h3>
            <ul className="schedule">
              <li>
                <span className="time">8:30AM – 9:30AM:</span> Bakery (optional)
              </li>
              <li>
                <span className="time">9:30AM – 10:30AM:</span> Bus to brunch
                (42 min)
              </li>
              <li>
                <span className="time">10:30AM – 11:00AM:</span> Explore
                Montmartre neighborhood
              </li>
              <li>
                <span className="time">11:00AM – 12:00PM:</span> Brunch @ La
                Maison Rose or Le Consulat
              </li>
              {/* Add other items similarly */}
            </ul>
          </div>
        </section>

        <aside className="sidebar-tourist">
          <div className="other-attractions">
            <h3>Other attractions</h3>
            <ul>
              <li>Bouquinistes (street art along Seine river)</li>
              <li>Peninsula Paris</li>
            </ul>
          </div>

          <div className="bakeries">
            <h3>Bakeries</h3>
            <ul>
              <li>Le Grenier franchise (best baguette)</li>
              <li>Le Meurice Bakery (popular)</li>
              <li>La Patisserie des Reves</li>
              <li>Stohrer</li>
              <li>Poilane Bakery</li>
            </ul>
          </div>

          <div className="departure-todo">
            <h3>Departure to-do</h3>
            <ul>
              <li>Covid test @airport</li>
              <li>Fill out green certificate</li>
            </ul>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default TouristItinerary;
