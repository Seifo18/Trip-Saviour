import React from 'react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import "../../styles/HistoricalGuest.css";

function HistoricalGuest() {
    const [historicalPlaces, setHistoricalPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTag, setSearchTag] = useState(""); // State for the search input
  const [tags, setTags] = useState([]);

  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:3002/historical-places")
      .then((response) => {
        setHistoricalPlaces(response.data);
        setLoading(false);

        const allTags = new Set();
        response.data.forEach((place) => {
          place.tags.forEach((tag) => allTags.add(tag));
        });
        setTags(Array.from(allTags));
      })
      .catch((err) => {
        console.error(err);
        setError("Error fetching historical places.");
        setLoading(false);
      });
  }, []);

 
    return (
        <div id="historical-section" className="container my-5">
            <div className="row text-center">
                <h1 className="mb-lg-5 mb-3">Historical Places</h1>    
                {historicalPlaces.slice(0, 3).map((place, index) => (
                    <div key={index} className="col-lg-4 col-md-6 col-sm-12 text-start">
                        <div className="card card-product rounded-3 p-2 mt-lg-0 mt-4">
                            <img className="img-square" src={place.pictures[0]} alt="" />
                            <h4 className="mt-2 px-2">{place.name}</h4>
                            <p className="px-2" style={{color: '#9095A1'}}>
                                {place.description.split('\n').length > 2 ? place.description.split('\n').slice(0, 2).join('\n') + '...' : place.description}
                            </p>
                        </div>
                    </div>
                ))}
                <button className="btn btn-lg btn-more w-25 mx-auto px-4 mt-4" 
                onClick={() => window.location.href = '/view-historicalPlaces'}>View More</button>
            
            </div>
        </div>
    );
}
export default HistoricalGuest;