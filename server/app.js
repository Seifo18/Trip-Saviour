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
// ================== Tour Guide Routes ================== //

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

// Start the server
app.listen(3002, () => {
    console.log("Server is running on port 3002...");
});