// app.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

// Initialize Express app
const app = express();
app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect("mongodb+srv://nourhanmorad8:rz8REez3PEX4u5KD@cluster0.q2q36.mongodb.net/Trip_Saviour?retryWrites=true&w=majority", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.log('MongoDB connection error: ', err));

// Import Models
const TourGuideModel = require("./models/Tourguide");
const ActivityModel = require("./models/Activity");
const ItineraryModel = require("./models/Itinerary");
const PreferenceModel = require("./models/Preference"); // Ensure you have this model
const SellerModel = require("./models/Seller.js");
const TouristModel = require("./models/Tourist.js");
const AdvertiserModel = require("./models/Advertiser.js");
const { productModel } = require('./models/product'); 
const placeModel = require('./models/HistoricalPlace'); // Correct path
// ================== Tour Guide Routes ================== //

const bcrypt = require('bcrypt'); // Make sure to install bcrypt
// Create or Update Profile
app.post("/tour_guide", async (req, res) => {
    try {
        const { username, email, password, age, mobileNumber, years_of_experience, previous_work, work_status } = req.body;

        const existingTourGuide = await TourGuideModel.findOne({ username, email, password });

        if (existingTourGuide) {
            existingTourGuide.age = age;
            existingTourGuide.mobileNumber = mobileNumber;
            existingTourGuide.years_of_experience = years_of_experience;
            existingTourGuide.previous_work = previous_work;
            existingTourGuide.work_status = work_status;

            await existingTourGuide.save();
            console.log("Profile updated:", existingTourGuide);
            return res.status(200).json(existingTourGuide);
        }

        return res.status(404).json({ message: "User does not exist. Please check your credentials." });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server is not working" });
    }
});

// Fetch Tour Guide Profile
app.get("/tour_guide", async (req, res) => {
    try {
        const { username, email, password } = req.query; // Get all three parameters
        
        // If username, email, and password are provided, filter by them
        const filter = {};
        if (username) filter.username = username;
        if (email) filter.email = email;
        if (password) filter.password = password;

        console.log('Filter:', filter); // Log the filter to see what's being searched

        const tourguides = await TourGuideModel.find(filter); // Apply the filter

        // Check if there are any tour guides found
        if (tourguides.length === 0) {
            console.log("No tour guides found."); // Log this for debugging
            return res.status(404).json({ message: "No tour guides found." });
        }

        console.log("Found tour guides:", tourguides); // Log the found tour guides
        res.json(tourguides); // Send the tour guide details
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server is not working" });
    }
});

// Update Profile
app.put("/tour_guide", async (req, res) => {
    try {
        const { username, email, password, age, mobileNumber, years_of_experience, previous_work, work_status } = req.body;

        // Find the existing tour guide based on username or email
        const existingTourGuide = await TourGuideModel.findOne({ username, email });

        if (existingTourGuide) {
            // Verify the password
            if (existingTourGuide.password !== password) {
                return res.status(401).json({ message: "Incorrect password." });
            }

            // Update fields
            if (age !== undefined) existingTourGuide.age = age;
            if (mobileNumber !== undefined) existingTourGuide.mobileNumber = mobileNumber;
            if (years_of_experience !== undefined) existingTourGuide.years_of_experience = years_of_experience;
            if (previous_work !== undefined) existingTourGuide.previous_work = previous_work;
            if (work_status !== undefined) existingTourGuide.work_status = work_status;

            await existingTourGuide.save();
            console.log("Profile updated:", existingTourGuide);
            return res.status(200).json(existingTourGuide);
        }

        return res.status(404).json({ message: "User does not exist. Please check your credentials." });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server is not working" });
    }
});

// ================== Activity Routes ================== //

// POST route to create a new activity
app.post('/activities', async (req, res) => {
    const { date, time, location, price, category, tags, specialDiscounts, bookingOpen } = req.body;
    try {
        const newActivity = new ActivityModel({
            date,
            time,
            location,
            price,
            category,
            tags,
            specialDiscounts,
            bookingOpen
        });
        await newActivity.save();
        res.status(201).json({ message: 'Activity created successfully', activity: newActivity });
    } catch (error) {
        res.status(500).json({ error: 'Error creating activity' });
    }
});

// GET route to fetch all activities
app.get('/activities', async (req, res) => {
    try {
        const activities = await ActivityModel.find();
        res.json(activities);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching activities' });
    }
});

// GET route to fetch activity by ID
app.get('/activities/:id', async (req, res) => {
    try {
        const activity = await ActivityModel.findById(req.params.id);
        if (!activity) {
            return res.status(404).json({ message: 'Activity not found' });
        }
        res.json(activity);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching activity' });
    }
});

// PUT route to update an activity by ID
app.put('/activities/:id', async (req, res) => {
    const { date, time, location, price, category, tags, specialDiscounts, bookingOpen } = req.body;
    try {
        const updatedActivity = await ActivityModel.findByIdAndUpdate(
            req.params.id,
            { date, time, location, price, category, tags, specialDiscounts, bookingOpen },
            { new: true }
        );
        if (!updatedActivity) {
            return res.status(404).json({ message: 'Activity not found' });
        }
        res.json({ message: 'Activity updated successfully', activity: updatedActivity });
    } catch (error) {
        res.status(500).json({ error: 'Error updating activity' });
    }
});

// DELETE route to delete an activity by ID
app.delete('/activities/:id', async (req, res) => {
    try {
        const deletedActivity = await ActivityModel.findByIdAndDelete(req.params.id);
        if (!deletedActivity) {
            return res.status(404).json({ message: 'Activity not found' });
        }
        res.json({ message: 'Activity deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Error deleting activity' });
    }
});

// ================== Itinerary Routes ================== //

// Create Itinerary Route
app.post("/itinerary", async (req, res) => {
    try {
        const {
            Itinerary_Name,
            tourGuideName,
            activities,
            preferences,
            locationToBeVisited,
            timeline,
            durationOfActivity,
            languageOfTour,
            price,
            date_time,
            accessibility,
            pickupLocation,
            dropoffLocation,
            booked,
            rating
        } = req.body;

        // Create a new itinerary
        const createdItinerary = new ItineraryModel({
            Itinerary_Name,
            tourGuideName,
            activities,
            preferences,
            locationToBeVisited,
            timeline,
            durationOfActivity,
            languageOfTour,
            price,
            date_time,
            accessibility,
            pickupLocation,
            dropoffLocation,
            booked,
            rating
        });

        // Add itinerary to the database
        const addItinerary = await createdItinerary.save();
        console.log("Itinerary created successfully:", addItinerary);
        res.status(201).json(addItinerary);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error while creating itinerary" });
    }
});

// Read All Itineraries Route
// Read All Itineraries Route
app.get("/itinerary", async (req, res) => {
    try {
        // Fetch all itineraries from the database
        const itineraries = await ItineraryModel.find(); // Fetch all itineraries
        console.log("All Itineraries:", itineraries); // Debugging log

        // If no itineraries are found, return an empty array
        if (!itineraries) {
            return res.status(404).json({ message: "No itineraries found." });
        }

        res.json(itineraries); // Return all itineraries
    } catch (err) {
        console.error("Error fetching itineraries:", err); // More specific error logging
        res.status(500).json({ message: "Server error while fetching itineraries." });
    }
});



// Update Itinerary Route
app.put("/itinerary/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const {
            Itinerary_Name,
            tourGuideName,
            activities,
            preferences,
            locationToBeVisited,
            timeline,
            durationOfActivity,
            languageOfTour,
            price,
            date_time,
            accessibility,
            pickupLocation,
            dropoffLocation,
            booked,
            rating
        } = req.body;

        // Find and update the itinerary
        const updatedItinerary = await ItineraryModel.findByIdAndUpdate(
            id,
            {
                Itinerary_Name,
                tourGuideName,
                activities,
                preferences,
                locationToBeVisited,
                timeline,
                durationOfActivity,
                languageOfTour,
                price,
                date_time,
                accessibility,
                pickupLocation,
                dropoffLocation,
                booked,
                rating
            },
            { new: true }
        );

        if (!updatedItinerary) {
            return res.status(404).json({ message: "Itinerary not found" });
        }

        res.json(updatedItinerary);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error while updating itinerary" });
    }
});

// Delete Itinerary Route
app.delete("/itinerary/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const deletedItinerary = await ItineraryModel.findByIdAndDelete(id);
        if (!deletedItinerary) {
            return res.status(404).json({ message: "Itinerary not found" });
        }
        res.json({ message: "Itinerary deleted successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error while deleting itinerary" });
    }
});

// ================== Preference Routes ================== //

// Create Preference Route
app.post("/preferences", async (req, res) => {
    try {
        const { userId, language, accessibilityNeeds, activityType, specialRequests } = req.body;

        const newPreference = new PreferenceModel({
            userId,
            language,
            accessibilityNeeds,
            activityType,
            specialRequests
        });

        await newPreference.save();
        res.status(201).json({ message: "Preference created successfully", preference: newPreference });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error while creating preference" });
    }
});

// Get All Preferences Route
app.get("/preferences", async (req, res) => {
    try {
        const preferences = await PreferenceModel.find();
        res.json(preferences);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error while fetching preferences" });
    }
});
// =============================== Tourist Registration ===============================

// Function to handle tourist creation
const createTourist = async (req, res) => {
    const { email, username, password, mobileNumber, nationality, date_of_birth, work_status } = req.body;
    try {
      const existingTourist = await TouristModel.findOne({ $or: [{ email }, { username }] });
      if (existingTourist) {
        return res.status(400).json({
          message: "Email or Username already in use, please choose a different one.",
        });
      }
  
      const tourist = await TouristModel.create({ email, username, password, mobileNumber, nationality, date_of_birth, work_status });
      res.status(200).json(tourist);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };
  
  app.post("/createTourist", createTourist);
  
  // Check if a tourist can book
  app.get("/canBook/:id", async (req, res) => {
    try {
      const tourist = await TouristModel.findById(req.params.id);
      if (!tourist) {
        return res.status(404).json({ error: "Tourist not found" });
      }
  
      if (tourist.age >= 18) {
        return res.status(200).json({ message: "This tourist can book." });
      } else {
        return res.status(403).json({ message: "Tourists under 18 cannot book." });
      }
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });
  
  // Check if a tourist can book
app.get("/canBook/:id", async (req, res) => {
    try {
      const tourist = await TouristModel.findById(req.params.id);
      if (!tourist) {
        return res.status(404).json({ error: "Tourist not found" });
      }
  
      if (tourist.age >= 18) {
        return res.status(200).json({ message: "This tourist can book." });
      } else {
        return res.status(403).json({ message: "Tourists under 18 cannot book." });
      }
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });
  
  // Update tourist data except the DOB
  const updateTourist = async (req, res) => {
    const { id } = req.params;
    const { email, username, password, mobileNumber, nationality, work_status } = req.body;
  
    try {
      const updatedTourist = await TouristModel.findByIdAndUpdate(
        id,
        { email, username, password, mobileNumber, nationality, work_status },
        { new: true, runValidators: true }
      );
      res.status(200).json(updatedTourist);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };
  
  app.put("/updateTourist/:id", updateTourist);
  
  // =============================== Tour Guide Registration ===============================
 // =============================== Tour Guide Registration ===============================

const registerTourGuide = async (req, res) => {
    const { username, email, password } = req.body;
  
    try {
      const existingUser = await TourGuideModel.findOne({ $or: [{ username }, { email }] });
      if (existingUser) {
        return res.status(400).json({ error: "Username or email already in use." });
      }
  
      const newTourGuide = await TourGuideModel.create({ username, email, password });
      res.status(201).json({ message: "Tour guide registered successfully", data: newTourGuide });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };
  
  app.post("/registerTourGuide", registerTourGuide);
  
  // =============================== Advertiser Registration ===============================
  
  // =============================== Advertiser Registration ===============================

const registerAdvertiser = async (req, res) => {
    const { username, email, password } = req.body;
  
    try {
      const existingAdvertiser = await AdvertiserModel.findOne({ $or: [{ email }, { username }] });
      if (existingAdvertiser) {
        return res.status(400).json({ error: "Username or email already in use" });
      }
  
      const newAdvertiser = await AdvertiserModel.create({ username, email, password });
      res.status(201).json({ message: "Advertiser registered successfully", data: newAdvertiser });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };
  
  app.post("/registerAdvertiser", registerAdvertiser);
  // =============================== Seller Registration ===============================

const registerSellerReg = async (req, res) => {
    const { username, email, password } = req.body;
    try {
      const existingSeller = await SellerModel.findOne({ $or: [{ email }, { username }] });
      if (existingSeller) {
        return res.status(400).json({ error: "Username or email already in use." });
      }
  
      const newSeller = await SellerModel.create({ username, email, password });
      res.status(201).json({ message: "Seller registered successfully", data: newSeller });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };
  
  app.post("/registerSellerReg", registerSellerReg);
  
  // =============================== Seller Management ===============================
  
 // =============================== Seller Management ===============================

// Function to display initial data in the database
async function displayInitialData() {
    try {
      const sellers = await SellerModel.find();
      console.log("Current Sellers in Database:");
      console.log(sellers);
    } catch (err) {
      console.error("Error fetching initial data:", err);
    }
  }
  
  
  // =============================== Create or Update Profile ===============================
app.post("/sellers", async (req, res) => {
    const { username, email, password, name, description } = req.body;
  
    try {
      // Find seller by username and email first
      const existingSeller = await SellerModel.findOne({ username, email });
  
      if (existingSeller) {
        // Check if the password matches
        if (existingSeller.password !== password) {
          return res.status(401).json({ message: "Incorrect password." });
        }
  
        // Update the name and description if they are provided
        if (name) existingSeller.name = name;
        if (description) existingSeller.description = description;
  
        await existingSeller.save(); // Save the updated seller
        console.log("Seller profile updated:", existingSeller);
        return res.status(200).json(existingSeller);
      }
  
      // If no seller is found with the given username and email, return an error
      return res.status(404).json({ message: "User does not exist. Please check your credentials." });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server is not working" });
    }
  });
  // Get all sellers
app.get("/sellers", async (req, res) => {
    try {
      const sellers = await SellerModel.find();
      if (sellers.length === 0) {
        console.log("No sellers found.");
        return res.status(404).json({ message: "No sellers found." });
      }
      console.log("Found sellers:", sellers);
      res.json(sellers);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server is not working" });
    }
  });
  
  // Get Seller Profile (login)
app.get("/sellers/login", async (req, res) => {
    try {
      const { username, email } = req.query;
  
      const filter = {};
      if (username) {
        filter.username = username;
      }
      if (email) {
        filter.email = email;
      }
  
      const seller = await SellerModel.findOne(filter);
  
      if (!seller) {
        return res.status(404).json({ message: "No seller found." });
      }
  
      // Optionally, include password verification if needed
  
      res.json(seller);
    } catch (err) {
      console.error("Error occurred:", err);
      res.status(500).json({ message: "Server is not working" });
    }
  });

  app.put("/sellers", async (req, res) => {
    try {
        const { username, email, password, name, description } = req.body;

        const existingSeller = await SellerModel.findOne({ username, email });

        if (existingSeller) {
            if (existingSeller.password !== password) {
                return res.status(401).json({ message: "Incorrect password." });
            }

            // Update fields if provided
            if (name !== undefined) existingSeller.name = name;
            if (description !== undefined) existingSeller.description = description;

            await existingSeller.save();
            console.log("Seller profile updated:", existingSeller);
            return res.status(200).json(existingSeller);
        }

        return res.status(404).json({ message: "Seller does not exist. Please check your credentials." });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server is not working" });
    }
});
app.get('/products', async (req, res) => {
    try {
        const products = await productModel.find();
  
        if (!products || products.length === 0) {
            return res.status(404).json({ message: "No products found" });
        }
  
        res.status(200).json(products);
    } catch (err) {
        res.status(500).json({ message: "Error retrieving products", error: err.message });
    }
  });
  // GET /tourist/profile/:username - Retrieve tourist profile by username
app.get("/tourist/profile/:username", async (req, res) => {
    try {
        const { username } = req.params;
        console.log('Searching for username:', username);

        // Retrieve tourist by username without password check
        const tourist = await TouristModel.findOne({ username });

        if (!tourist) {
            return res.status(404).json({ message: "Tourist not found" });
        }

        // Send the profile data (excluding the password)
        const { password, ...profileData } = tourist.toObject();  // Exclude the password
        res.status(200).json(profileData);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error retrieving profile", error: err.message });
    }
});

app.get("/tourist", async (req, res) => {
    try {
        const tourists = await TouristModel.find(); // Fetch all users
        res.status(200).json(tourists); // Return the list of tourists
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error retrieving tourists", error: err.message });
    }
});



// Assuming you have a login endpoint
// Assuming you're using Express
// POST route to login as a tourist


// Ensure you have middleware to parse JSON requests
app.use(express.json());

app.post("/tourist/login", async (req, res) => {
    const { username, password } = req.body; // Removed email from the body

    try {
        // Find the tourist by username only
        const tourist = await TouristModel.findOne({ username });

        if (!tourist) {
            return res.status(401).json({ message: "Invalid credentials." });
        }

        // Validate the password directly (no hashing)
        if (tourist.password !== password) {
            return res.status(401).json({ message: "Invalid credentials." });
        }

        // Login success
        res.status(200).json({ message: "Login successful", tourist });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});
app.get("/tourists", async (req, res) => {
    try {
        // Retrieve all tourists from the database
        const tourists = await TouristModel.find(); // Fetch all tourists

        // Check if there are any tourists found
        if (!tourists || tourists.length === 0) {
            console.log("No tourists found."); // Log this for debugging
            return res.status(404).json({ message: "No tourists found." });
        }

        console.log("Found tourists:", tourists); // Log the found tourists
        res.json(tourists); // Send the tourist details
    } catch (err) {
        console.error("Error fetching tourists:", err);
        res.status(500).json({ message: "Server error" });
    }
});



app.post("/tourist/profile", async (req, res) => {
    const { username, email, password, age, nationality, mobileNumber, work_status } = req.body;

        const existingTourist = await TouristModel.findOne({ username });

        if (existingTourist) {
            existingTourist.email = email || existingTourist.email;
            existingTourist.age = age || existingTourist.age;
            existingTourist.nationality = nationality || existingTourist.nationality;
            existingTourist.mobileNumber = mobileNumber || existingTourist.mobileNumber;
            existingTourist.work_status = work_status || existingTourist.work_status;

            await existingTourist.save();
            console.log("Profile updated:", existingTourist);
            return res.status(200).json(existingTourist);
        }
    },);







    // Update Tourist Profile
app.put("/tourists/:username", async (req, res) => {
    const { username } = req.params;
    const updatedData = req.body;

    try {
        const updatedTourist = await TouristModel.findOneAndUpdate({ username }, updatedData, { new: true });

        if (!updatedTourist) {
            return res.status(404).json({ message: "Tourist not found." });
        }

        res.json({ message: "Profile updated successfully.", tourist: updatedTourist });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to update profile." });
    }
});
    
    




    app.get('/search', async (req, res) => {
        let { name, category, tag } = req.query;
    
        // Log the model definitions
       console.log('Place Model:', placeModel);
console.log('Activity Model:', ActivityModel);
    
        try {
            const searchResults = {
                historicalPlaces: [],
                activities: [],
                itineraries: []
            };
    
            // Searching by name
            if (name) {
                name = name.trim();
                searchResults.historicalPlaces = await placeModel.find({ name: { $regex: name, $options: 'i' } });
                searchResults.activities = await ActivityModel.find({ name: { $regex: name, $options: 'i' } });
                searchResults.itineraries = await ItineraryModel.find({ Itinerary_Name: { $regex: name, $options: 'i' } });
            }
    
            // Searching by category
            if (category) {
                category = category.trim();
                searchResults.historicalPlaces = await placeModel.find({ category: { $regex: category, $options: 'i' } });
                searchResults.activities = await ActivityModel.find({ category: { $regex: category, $options: 'i' } });
                searchResults.itineraries = await ItineraryModel.find({ preferences: { $regex: category, $options: 'i' } });
            }
    
            // Searching by tag
            if (tag) {
                tag = tag.trim();
                searchResults.historicalPlaces = await placeModel.find({ tags: { $regex: tag, $options: 'i' } });
                searchResults.activities = await ActivityModel.find({ tags: { $regex: tag, $options: 'i' } });
                searchResults.itineraries = await ItineraryModel.find({ activities: { $regex: tag, $options: 'i' } });
            }
    
            res.status(200).json(searchResults);
        } catch (err) {
            res.status(500).json({ message: "Error searching", error: err.message });
        }
    });



  
  
// Start the server
app.listen(3002, () => {
    console.log("Server is running on port 3002...");
});