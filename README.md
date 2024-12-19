 <h3 style="text-align: left;">Introducing Our All-in-One Travel Planner</h3>
 <div align="center">
  <h1>Trip Saviour ⛱️⛵🌊</h1>
</div>

 


Introducing our comprehensive travel platform, designed to simplify and enhance your vacation planning experience. Whether you're envisioning a journey through historic landmarks, a relaxing retreat on serene beaches, or fun-filled family adventures, our app brings all the essential tools together to help you create the perfect trip.


---

## Table of Contents
1. [About the Project](#about-the-project)
2. [Motivation](#motivation)
3. [Build Status](#build-status)
4. [Code Style](#code-style)
5. [Screenshots](#screenshots)
6. [Features](#features)
7. [Tech Stack](#tech-stack)
8. [Code Examples](#code-examples)
9. [Installation](#installation)
10. [How to Use](#how-to-use)
11. [API Refrences](#api-refrences)
10. [Tests](#tests)
11. [Roadmap](#roadmap)
12. [Contributing](#contributing)
13. [Credits](#credits)
14. [License](#license)
15. [Contact](#contact)

---

# About the Project

The **Virtual Trip Planner** simplifies travel planning by offering:
- Personalized recommendations based on user preferences (budget, interests, travel dates).
- Interactive maps for visualizing destinations and routes.
- Seamless integration with travel for real-time data on flights, hotels, and activities.

This project aims to make travel planning hassle-free and enjoyable.

---

# Motivation

This project was developed as part of the Advanced Computer Lab course (CSEN 704) at the German University in Cairo, Egypt. It was collaboratively designed and implemented by a team of 10 Media Engineering students.The project reflects the culmination of our theoretical knowledge and practical skills, with a focus on innovative problem-solving and teamwork.

---

# Build Status

![Build Status](https://img.shields.io/badge/build-passing-brightgreen) 
![Tests](https://img.shields.io/badge/tests-93%25-success) 
- **Current Status:** Stable and functional.
- **Sprint Development:** Completed over 3 sprints.
- **Functioning Features:** Most planned features have been implemented and tested successfully.
- **Known Issues:**  Minimal issues identified in:
- Exchange currency API has only 3 currencies so far.
- Promo codes are sent every second, instead of once at 12AM.
- Notifications that remind the tourists of upcoming events they paid for are still under development.
-Missing of some back buttons , users rely on the back button of the browser.
- **Test Coverage:** Key functionalities have been tested manually to ensure reliability.

- **Release Version:** v1.0 (Final Submission)

---
# Code Style

 
![Code Style](https://img.shields.io/badge/code%20style-Airbnb-yellow)


Airbnb code style is what we attempted to stay consistent with throughout the entire development of the project with some very minor inconsistencies (e.g., mixed quotes and variable naming). In future developments, we plan to resolve these inconsistencies.

---
# Screenshots

1. **Home Page**
   
   ![WhatsApp Image 2024-12-09 at 05 35 07_ed66b580](https://github.com/user-attachments/assets/9a66fe60-f1d2-4fb9-8bee-94cd5217ff1e)







2. **Admin Dashboard**
   
   ![WhatsApp Image 2024-12-09 at 05 17 27_094d1deb](https://github.com/user-attachments/assets/7c46c7e7-1459-4e1a-9e5d-e6bc6649cd4f)
   
3. **Products**
   
![WhatsApp Image 2024-12-09 at 06 03 40_768ecebd](https://github.com/user-attachments/assets/dea4df37-2f24-4584-bbd7-8bf79501a2ac)


4. **Tourist Profile**
      
![WhatsApp Image 2024-12-09 at 06 01 19_1aff585f](https://github.com/user-attachments/assets/63a3840e-cae7-4c87-a1d2-59f5880735f0)


5. **Explore Activities**

![WhatsApp Image 2024-12-09 at 06 02 41_4b2dec01](https://github.com/user-attachments/assets/bd1d647f-8edb-44a3-b973-53d8a0a6f552)

---
---
# Features

### **User Management**
- **Account Management**: Secure login for all users (tourists, tour guides , advertisers , sellers , tourism governors and admins), password reset via OTP, and password change.
- **User Registration**: Flexible sign-up options for tourists, tour guides, advertisers and sellers.
- **Profile Management**: Create, read, update, and profiles for all user roles, with specialized fields tailored to each user.
- **Document Verification**: Upload and validate ID documents for roles requiring verification, such as tour guides, sellers and advertisers.
- **Terms and Conditions**: Enforce acceptance of terms and conditions before using the platform for tour guides , sellers and advertisers only once.
- **Explore Hub**:Guests can easily view all the upcoming activities, itineraries, and historical places/museums and can filter and sort them to find options that best suit their preferences.
### **Tourist Features**
- **Profile Page**: Any tourist can view his profile and update his info except username and wallet they are not editable.
- **Change password**: Enter current password , new password and confirmation of new password to change your password successfully.
- **Step by step**: View a step-by-step guide on the steps you must take in order to begin my vacation
- **Request account deletion**: Any tourist can request his account to be delete his account.
- **Explore Hub**:Tourists can easily view all the upcoming activities, itineraries, and historical places/museums and can filter and sort them to find options that best suit their preferences.
- **Vacation Planning**: Customize itineraries based on selected preferences like budget, historic areas, beaches, and shopping.
- **Activity and Event Booking**: Book flights, hotels, transportation, events, and itineraries within the platform and booking can be only cancelled 48 hours before the start of the event/ activity or itinerary.
- **Products GiftShop**:Tourists can view a comprehensive list of all available products, including details such as product pictures, price, description, seller information, ratings, and reviews. Additionally, touirsts can filter products based on price and sort them by ratings to make informed purchasing decisions.
- **Notifications**: Receive timely alerts for upcoming events and promotional offers on system and via email.
- **Payment and Wallet**: Flexible payment options, including wallet, credit card, cash on delivery and Stripe integration. Wallet updates after cancellations or point redemption.
- **Promocodes**: Tourist can use his Promo code on anything in the website.
- **Loyalty Rewards**: Earn points, levels, and badges for bookings and redeem them for wallet credits.
- **Social Interaction**: Share activities and itineraries, rate and review tour guides, itineraries,events and products.
- **Wishlist and Cart**: Bookmark activities,add product to wishlist, add products to cart , view them and manage purchases through a cart system.
- **File a complaint**: Any tourist can file a complaint and view them in his complaints.
  
### **Tour Guide Features**
- **Profile Pages**: Any tourguide can create and view his account and upload profile picture after being accepted on the system .
- **Change password**: Enter current password , new password and confirmation of new password to change your password successfully.
- **Request account deletion**: Any tourguide can request his account to be delete his account.
- **Itinerary Management**: Create, read, update, and delete customizable itineraries with detailed activity breakdowns.
- **Itinerary Acctivation**:Tourguides can manage the activation and deactivation of their itineraries.
- **Reporting and Analytics**: View and filter reports on revenue, bookings, and tourist participation.
- **Notifications**: Get notified about his flagged itineraries on system and email.

### **Advertiser Features**
- **Profile Pages**: Any advertiser can create and view his account and upload profile picture after being accepted on the system .
- **Change password**: Enter current password , new password and confirmation of new password to change your password successfully.
- **Request account deletion**: Any advertiser can request his account to be delete his account.
- **Activity Management**: Create and manage activities with categories, tags, discounts, and booking details.
- **Reporting**: Analyze sales and attendance data, with filtering options for deeper insights.
- **Promotional Tools**: Use curated tags and categories to improve activity visibility.
- **Notifications**: Get notified about his flagged activities on system and email.

### **Seller Features**
- **Profile Pages**: Any seller can create and view his account and upload profile picture after being accepted on the system .
- **Change password**: Enter current password , new password and confirmation of new password to change your password successfully.
- **Request account deletion**: Any advertiser can request his account to be delete his account.
- **Product Management**: Manage an in-app gift shop with product listings, images, pricing, and inventory tracking and can archive any product.
- **Wishlist and Cart Integration**: Engage tourists with product wishlists and seamless checkout.
- **Sales Reporting**: Analyze sales and inventory to optimize offerings.
- **Notifications**: Get notified when my products are out of stock on system and email.
  
### **Admin Features**
- **Change password**: Enter current password , new password and confirmation of new password to change your password successfully.
- **Platform Oversight**: Approve or reject registrations for tour guides, advertisers, and sellers based on uploaded documents.
- **Accounts deletion**: Delete any account off system or accept/reject requested accounts to be deleted.
- **Invite Users**: Add another admin or tourism governor to the system.
- **Content Management**: Add, update, or delete categories and preferences .
- **Complaint Resolution**: Manage and respond to user complaints with filtering and sorting capabilities and mark complaint as pending/resolved.
- **Reporting**: Generate comprehensive sales reports and track user metrics.View a sales report containing all my revenue from different events/ itineraries/ sales from the gift shop.
- **Flag Events/Itinerary**:Flag an event/ itinerary deem inappropriate .
- **View Contribution**: View the number of users in total and the number of new users per month.
- **Promo Codes**: Create promotional codes and birthday discounts to drive user engagement.
- **Product Management**: Manage an in-app gift shop with product listings, images, pricing, and inventory tracking and can archive any product.
- **Notifications**: Get notified when my products are out of stock on system and email.

### **Tourism Governor Features**
- **Cultural Content Management**: Add and manage museums and historical sites. Assign tags like "monument" or "religious site."
- **Custom Tags**: Enrich user experiences with tags based on historical periods and themes.

### **Search and Discovery**
- **Powerful Search**: Search for activities, itineraries, products, and historical locations using names, categories, or tags.
- **Filtering and Sorting**: Refine searches by budget, date, preferences, ratings, and more.
- **User Education**: Provide step-by-step guides to help users navigate and maximize the platform.

### **E-commerce and Payment**
- **Integrated Shopping**: Explore products, save them in a wishlist, and complete purchases through secure checkout.
- **Dynamic Pricing**: Support multi-currency pricing and special offers for events and products.
- **Cancellation and Refunds**: Manage cancellations and process refunds back to wallets.

### **Real-Time Updates**
- **Notification System**: Alerts for flagged events, new bookings, and upcoming activities.
- **Live Updates**: Ensure tourists and sellers are always aware of the latest system changes and promotions.

### **Miscellaneous Features**
- **Help and Support**: File and track complaints for any issues encountered.
---
---

# Tech Stack

- **Frontend**: React.js, Bootstrap
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **api**: Google Maps , ExchangeRate , NodeMailer , Amadeus , Stripe 

---

# Code Examples


### 1. Send OTP

**Description:** Sends a 4-digit OTP to the user's email.  
**Endpoint:** `POST /api/send-otp`  
**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Code Snippet (FrontEnd):**
``` js
const handleVerifyOtp = async () => {
    const enteredOtp = otp.join('');
    try {
      // Make an actual API call to verify OTP
      const response = await axios.post('http://localhost:3002/api/verify-otp', {
        email,
        otp: enteredOtp,
      });

      if (response.data.success) {
        setSuccess('OTP verified successfully!');
        setError('');

        // Navigate to the Reset Password page
        navigate('/reset-password', { state: { email } });
      } else {
        setError(response.data.message || 'Invalid OTP. Please try again.');
        setSuccess('');
      }
    } catch (err) {
      setError('Error verifying OTP. Please try again.');
      setSuccess('');
    }
  };
```
**BackEnd:**
``` js
/ Send OTP endpoint
router.post('/send-otp', async (req, res) => {
  const { email } = req.body;

  // Validate email format
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!email || !emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: 'Invalid email format.' });
  }

  // Generate a random 4-digit OTP
  const otp = crypto.randomInt(1000, 9999);

  // Store the OTP with a short expiration time (e.g., 5 minutes)
  otpStore[email] = {
    otp,
    expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes
  };

  try {
    // Send the OTP via email
    await transporter.sendMail({
      from: `"Trip Saviour" <${process.env.EMAIL_USER}>`, // Sender address
      to: email, // Recipient's email
      subject: 'Your OTP Code', // Subject line
      text: `Your OTP is ${otp}. It is valid for 5 minutes.`, // Plain text body
    });

    res.status(200).json({ success: true, message: 'OTP sent to email.' });
  } catch (error) {
    console.error('Error sending email:', error);
    if (error.code === 'EAUTH') {
      return res.status(500).json({ success: false, message: 'Authentication error with email provider.' });
    }
    res.status(500).json({ success: false, message: 'Failed to send OTP.' });
  }
});

// Verify OTP endpoint
router.post('/verify-otp', (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({ success: false, message: 'Both email and OTP are required.' });
  }

  // Check if the OTP exists and has not expired
  const record = otpStore[email];
  if (!record) {
    return res.status(404).json({ success: false, message: 'OTP not found or expired.' });
  }

  if (Date.now() > record.expiresAt) {
    delete otpStore[email]; // Remove expired OTP
    return res.status(400).json({ success: false, message: 'OTP has expired.' });
  }

  if (parseInt(otp, 10) !== record.otp) {
    return res.status(400).json({ success: false, message: 'Invalid OTP.' });
  }

  // OTP is valid
  delete otpStore[email]; // Clean up after successful verification
  res.status(200).json({ success: true, message: 'OTP verified successfully.' });
});

// Set up a cleanup interval to remove expired OTPs every minute
setInterval(() => {
  for (const email in otpStore) {
    if (otpStore[email].expiresAt < Date.now()) {
      delete otpStore[email]; // Remove expired OTP
    }
  }
}, 60 * 1000); // Run every minute
```
### 2. File a Complaint

**Description:** Allows tourists to file a complaint by providing a title, body, and date. The complaint is associated with the tourist's username.  
**Endpoint:** `POST /complaints`  
**Request Body:**
```json
{
  "Title": "Complaint Title",
  "Body": "Details about the complaint.",
  "Date": "2024-12-08",
  "TouristUsername": "tourist123"
}
```


**Code Snippet (FrontEnd):**
``` js
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  try {
    const response = await axios.post('http://localhost:3002/complaints', {
      Title,
      Body,
      Date,
      TouristUsername: Username, // Retrieve from localStorage or session
    });
    alert(response.data.message);
    setTitle('');
    setBody('');
    setDate('');
    setModalShow(false); // Close modal on successful submission
  } catch (error) {
    console.error('Error filing complaint:', error);
    alert('Error filing complaint');
  } finally {
    setIsSubmitting(false);
  }
};

```
**BackEnd:**
``` js
app.post('/complaints', async (req, res) => {
  try {
    const { TouristUsername, Title, Body, Date } = req.body; // Destructure from request body
    const newComplaint = new ComplaintModel({
      TouristUsername, // Store username in the complaint
      Title,
      Body,
      Date,
    });
    await newComplaint.save();
    console.log(newComplaint);
    res.status(201).json({
      message: 'Complaint filed successfully',
      complaint: newComplaint,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

```
### 3. Create a Product

**Description:** Allows sellers to create a new product by providing details such as name, description, ratings, reviews, price, and quantity.  
**Endpoint:** `POST /createProduct`  
**Request Body:**
```json
{
  "Name": "Product Name",
  "Description": "Product Description",
  "sellerUsername": "seller123",
  "Ratings": 5,
  "Reviews": "This product is amazing!",
  "Price": 100,
  "Quantity": 10
}
```




**Code Snippet (FrontEnd):**
``` js
const handleCreateProduct = async () => {
  try {
    const response = await axios.post(
      'http://localhost:3002/createProduct',
      newProduct
    );
    console.log('Product created successfully:', response.data);
    setProducts([...products, response.data]);
    setNewProduct({
      Name: '',
      Description: '',
      sellerUsername: '',
      Ratings: '',
      Reviews: '',
      Price: '',
      Quantity: '',
    });
    setSuccessMessage('Product created successfully!'); // Display success message

    // Clear the success message after 3 seconds
    setTimeout(() => setSuccessMessage(''), 3000);
  } catch (error) {
    console.error('Error creating product:', error);
    alert('Failed to create product. Please try again.');
  }
};


```
**BackEnd:**
``` js
const createProduct = async (req, res) => {
  try {
    const newProduct = new productModel({ ...req.body });
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

```


---

# Installation

### Prerequisites
- [Express](https://expressjs.com/en/starter/installing.html)
- [Node.js](https://nodejs.org/en/download/)
- [Nodemon](https://www.npmjs.com/package/nodemon)
- [Mongoose](https://www.npmjs.com/package/mongoose)
- [MongoDB](https://www.mongodb.com/try/download/community)
- [React](https://www.npmjs.com/package/react)
- [Git](https://www.npmjs.com/package/git)
- [Axios](https://www.npmjs.com/package/axios)
- [Postman](https://www.postman.com/downloads/)



### Steps
1. Clone the repository:
   ```bash
   git clone https://github.com/Advanced-computer-lab-2024/Trip-Saviour-.git
   ```
2. Navigate to the project directory:
   ```bash
   cd Trip-Saviour-
   ```
3. Navigate to the frontend directory:
   ```bash
   cd client
   ```
4. Install frontend dependencies:
   ```bash
   npm install
   ```
5. Navigate to the backend directory:
   ```bash
   cd server
   ```
6. Install backend dependencies:
   ```bash
   npm install
   ```
7. Start the server:
   ```bash
   node app.js
   ```
8. Start the application (in frontend directory/terminal):
   ```bash
   npm start
   ```

---

# How To Use

### Step 1:Getting Started  
Follow these steps to begin your journey with our app:  
1. **Launch App**  
   - Open the app in your browser at http://localhost:3000.

2. **Register Your Account**  
   - **Tourists**: Sign up using your email, username, password, mobile number, nationality, date of birth, and occupation.  
     > Note: Users under 18 cannot make bookings.  
   - **Tour Guides, Advertisers, Sellers**: Register using your username, email, and password.  
     - Upload necessary documents (e.g., ID, certificates, etc) for verification.  

3. **Log In**  
   - Log in using your registered username and password.  
   - Forgot your password? Recover it using an OTP sent to your registered email.  

---

### Step 2: Setting Up Your Profile  
1. **Tourists**: Update your profile with details like name and contact information. Your wallet and username are not editable.  
2. **Tour Guides**: Add professional details like experience, previous work, and contact information.  
3. **Advertisers and Sellers**: Create profiles with company details, including website links and logos.  

---

### Step 3: Explore and Plan  
1. **Search Activities and Places**  
   - Use the search bar to find museums, historical places, activities, or itineraries by name, category, or tags.  

2. **Filter and Sort Options**  
   - Narrow your search by budget, preferences (e.g., beaches, historic areas), dates, or ratings.  
   - Sort results by price, ratings, or relevance.  

3. **View Recommendations**  
   - Check out curated itineraries, events, and activities tailored to your preferences.  

---

### Step 4: Booking and Payments  
1. **Book Activities or Itineraries**  
   - Browse through available options and book directly in the app.  
   - Pay securely using your wallet, credit/debit card (via Stripe) for eligible purchases.  

2. **Flight and Hotel Reservations**  
   - Use integrated third-party services to book flights and hotels effortlessly without redirection.  

3. **Manage Your Bookings**  
   - View all upcoming and past bookings in the **My Bookings** section.  

---

### Step 5: Notifications and Support  
1. **Stay Notified**  
   - Receive alerts for flagged events, upcoming bookings, or saved activities opening for bookings.  
   - Choose to receive notifications via email or directly in the app.  

2. **File Complaints**  
   - Navigate to the **Help & Support** section to report issues or seek assistance.  

3. **Track Your Wallet**  
   - Monitor your wallet for refunds, loyalty points, and redeemed rewards.  

Enjoy a seamless travel planning experience with our app!
---
---


#  API Refrences

The backend power the Virtual Trip Planner. Here's an example of an endpoint:

### Flight Booking
Get flight offers from Amadeus API.

**Endpoint:**
```http
GET https://test.api.amadeus.com/v2/shopping/flight-offers?originLocationCode=${origin}&destinationLocationCode=${destination}&departureDate=${departureDate}&returnDate=${returnDate}&adults=${adults}&max=${maxResults}```
```
#### Parameters:
<li>origin (string): The IATA code of the origin airport (e.g., "JFK").
<li>destination (string): The IATA code of the destination airport (e.g., "LAX").
<li>departureDate (string): The departure date in YYYY-MM-DD format (e.g., "2024-12-15").
<li>returnDate (string): The return date in YYYY-MM-DD format (e.g., "2024-12-25").
<li>adults (integer): The number of adult passengers (e.g., 1).
<li>maxResults (integer): The maximum number of flight offers to return (e.g., 10).

#### Response:
```json
{
  "meta": {
    ...
  },
  "data": [
    {
      "type": "flight-offer",
      "id": "1",
      "source": "GDS",
      "instantTicketingRequired": false,
      "nonHomogeneous": false,
      "oneWay": false,
      "lastTicketingDate": "2024-12-12",
      "numberOfBookableSeats": 9,
      "itineraries": [
        {
          "duration": "PT6H10M",
          "segments": [
            {
              "departure": {
                "iataCode": "JFK",
                "terminal": "4",
                "at": "2024-12-15T07:30:00"
              },
              "arrival": {
                "iataCode": "LAX",
                "terminal": "7",
                "at": "2024-12-15T10:40:00"
              },
              "carrierCode": "AA",
              "number": "100",
              "aircraft": {
                "code": "321"
              },
              "operating": {
                "carrierCode": "AA"
              },
              "duration": "PT6H10M",
              "id": "1",
              "numberOfStops": 0,
              "blacklistedInEU": false
            }
          ]
        }
      ],
      "price": {
        "currency": "USD",
        "total": "500.00",
        "base": "450.00",
        "fees": [
          {
            "amount": "50.00",
            "type": "SUPPLIER"
          }
        ],
        "grandTotal": "500.00"
      },
      "pricingOptions": {
        "fareType": [
          "PUBLISHED"
        ],
        "includedCheckedBagsOnly": true
      },
      "validatingAirlineCodes": [
        "AA"
      ],
      "travelerPricings": [
        {
          "travelerId": "1",
          "fareOption": "STANDARD",
          "travelerType": "ADULT",
          "price": {
            "currency": "USD",
            "total": "500.00",
            "base": "450.00"
          },
          "fareDetailsBySegment": [
            {
              "segmentId": "1",
              "cabin": "ECONOMY",
              "fareBasis": "Y",
              "brandedFare": "MAIN",
              "class": "Y",
              "includedCheckedBags": {
                "quantity": 1
              }
            }
          ]
        }
      ]
    }
  ],
  "dictionaries": {
    ...
  }
}
```

For detailed  documentation, visit [ Amadeus API Docs](https://developers.amadeus.com/self-service/category/flights/api-doc/flight-offers-search).

### Hotel Booking
Find hotels by city from Amadeus API.

**Endpoint:**
```http
GET https://test.api.amadeus.com/v1/reference-data/locations/hotels/by-city?cityCode=${cityCode}
```
#### Parameters:
<li>cityCode (string): The IATA code of the city (e.g., "NYC").

#### Response:
```json
{
  "meta": {
    ...
  },
  "data": [
    {
      "type": "hotel",
      "hotelId": "XKPARC12",
      "chainCode": "RT",
      "name": "Hotel Ritz",
      "cityCode": "PAR",
      "latitude": 48.869926,
      "longitude": 2.320025,
      "address": {
        "lines": [
          "15 Place Vendôme"
        ],
        "postalCode": "75001",
        "cityName": "Paris",
        "countryCode": "FR"
      },
      "contact": {
        "phone": "+33123456789",
        "fax": "+33123456780"
      },
      "rating": "5"
    }
  ]
}
```

For detailed  documentation, visit [Amadeus API Docs](https://developers.amadeus.com/self-service/category/hotels/api-doc/hotel-booking).


### Stripe Payment Integration
Integrate payments using Stripe.

**Endpoint:**
```http
POST http://localhost:3002/create-checkout-session
```
#### Parameters:
<li>publickey (string): The public key from your Stripe account.
<li>category (string): The payment category.
<li>toBePayedFor (array): List of products to be paid for.
<li>currency (string): The currency for the transaction.

#### Response:
```json
{
  sessionId (string): The ID of the created checkout session.
}
```
For detailed  documentation, visit [Stripe API Docs](https://docs.stripe.com/api)

### Exchange Rate 
Get real-time currency exchange rates from exchangerate-.com.

**Endpoint:**
```http
GET https://.exchangerate-.com/v4/latest/{base-currency}
```
#### Parameters:
<li>base-currency (string): The currency code to convert from (e.g. USD)

#### Response:
```json
{
  "base": "USD",
  "date": "2024-03-20", 
  "rates": {
    "EUR": 0.9185,
    "GBP": 0.7860,
    "EGP": 30.90,
    "JPY": 148.45
  }
}
```

For detailed  documentation, visit [Exchange Rate  Docs](https://api.exchangerate-api.com).

---

# Tests

To test the backend routes for the following, you can use Postman. Below are some examples:

### Create a New Activity
- **Method:** POST
- **Endpoint:** `/wael/activities`
- **Headers:** `Content-Type: application/json`
- **Body:** 
  ```json
  {
    "name": "Hiking Adventure",
    "description": "A thrilling hike through the mountains.",
    "location": "Rocky Mountains",
    "date": "2024-12-15",
    "price": 50
  }

  ### Expected Response

### Response Body

1. **Success Response:**
   - **Status Code:** `201 Created`
   - **Response Body:**
     ```json
     {
       "message": "Activity created successfully",
       "activity": {
         "_id": "unique-activity-id",
         "name": "Hiking Adventure",
         "description": "A thrilling hike through the mountains.",
         "location": "Rocky Mountains",
         "date": "2024-12-15T00:00:00.000Z",
         "price": 50,
         "createdAt": "2024-12-08T12:00:00.000Z",
         "updatedAt": "2024-12-08T12:00:00.000Z",
         "__v": 0
       }
     }
     ```

2. **Error Responses:**

   - **Missing Required Fields:**
     - **Status Code:** `400 Bad Request`
     - **Response Body:**
       ```json
       {
         "error": "Name, description, location, date, and price are required."
       }
       ```

   - **Server Error:**
     - **Status Code:** `500 Internal Server Error`
     - **Response Body:**
       ```json
       {
         "error": "Error creating activity"
       }
       ```



### Filter Historical Places by Tags
- **Method:** GET
- **Endpoint:** `GET /filterHistoricalPlaces`
- **Headers:** `Content-Type: application/json`
- **Description:** Fetches historical places filtered by specified tags. Tags can be provided as a comma-separated list.

- **Query Parameters:**
  - `tags` (optional): A comma-separated list of tags for filtering (e.g., `Museum,Castle`).
- **Body:** 
  ```json
  {
    "_id": "unique-id-1",
    "name": "National History Museum",
    "description": "Explore the country's rich history.",
    "location": "Downtown",
    "historicalSignificance": "An iconic historical landmark.",
    "entryFeeForeign": 250,
    "entryFeeNative": 200,
    "entryFeeStudent": 150,
    "openingHours": "9:00 AM - 6:00 PM",
    "pictures": ["image1.jpg", "image2.jpg"],
    "category": "Museum",
    "tags": ["Museum", "History"],
    "type": "Museum",
    "governorUsername": "governor1",
    "governorId": "gov-id-1",
    "createdAt": "2024-12-01T00:00:00.000Z",
    "updatedAt": "2024-12-01T00:00:00.000Z"
  }


### Update Itinerary by ID
- **Method:** PUT
- **Endpoint:** `PUT /itinerary/:id`
- **Description:** Updates the details of an itinerary by its unique ID. If the itinerary is flagged, a notification email is sent to the associated tour guide.
- **Path Parameters:**
  - `id` (required): The unique ID of the itinerary to update.
- **Request Body:**
  ```json
  {
    "Itinerary_Name": "Cultural City Tour",
    "tourGuideName": "JohnDoe",
    "activities": [
      { "time": "10:00 AM", "name": "Museum Visit" },
      { "time": "12:00 PM", "name": "Lunch at City Square" }
    ],
    "preferences": ["History", "Walking"],
    "locationToBeVisited": ["City Museum", "Old Town"],
    "languageOfTour": "English",
    "price": 50,
    "date_time": "2024-12-15T10:00:00Z",
    "accessibility": ["Wheelchair Accessible"],
    "pickupLocation": "Hotel Lobby",
    "dropoffLocation": "Hotel Lobby",
    "booked": true,
    "rating": 4.5,
    "isFlagged": true,
    "bookedBy": ["User123", "User456"]
  }

### How to Test the previous with Postman
- Set Method: PUT
- Set URL: http://<your-server-url>/itinerary/:id (Replace :id with a valid itinerary ID)
- Set Headers:
- Content-Type: application/json
- Set Body: Use the example JSON in the Request Body section.
- Click Send: Verify the updated itinerary in the response.



### Register Seller
- **Method:** `POST`
- **Endpoint:** `POST /registerSellerReg`
- **Description:** Registers a new seller with the required information and document uploads. The seller's status is set to "Pending" by default.
- **Headers:**
  - `Content-Type: multipart/form-data`
- **Request Body (Form-Data):**
  - **Fields:**
    - `username` (string, required): Unique username for the seller.
    - `email` (string, required): Unique email address for the seller.
    - `password` (string, required): Seller's password (should be hashed in production).
    - `idSellerProof` (file, required): Upload for seller's ID proof.
    - `taxationRegisteryCard` (file, required): Upload for seller's taxation registry card.

#### Example Form-Data in Postman:
- **Key:** `username`
  - **Value:** `sellerUser`
- **Key:** `email`
  - **Value:** `seller@example.com`
- **Key:** `password`
  - **Value:** `securePassword123`
- **Key:** `idSellerProof`
  - **Value:** Upload file (e.g., `idProof.jpg`)
- **Key:** `taxationRegisteryCard`
  - **Value:** Upload file (e.g., `taxCard.jpg`)


### Expected Response

#### Success Response:
- **Status Code:** `201 Created`
- **Response Body:**
  ```json
  {
    "message": "Seller registered successfully",
    "data": {
      "_id": "unique-id",
      "username": "sellerUser",
      "email": "seller@example.com",
      "name": "placeholder",
      "description": "placeholder",
      "documents": {
        "idSellerProof": "/path/to/idProof.jpg",
        "taxationRegisteryCard": "/path/to/taxCard.jpg"
      },
      "status": "Pending",
      "revenue": 0
    }
  }

**Our app has many other routes that can be tested with Postman, so we decided to summarize and use different methods with different objects and user types!**
  


---

# Roadmap

- [x] Basic itinerary generation
- [x] Integration with travel s
- [ ] Social media sharing
- [ ] Enhanced multi-language support

---

## Contributing

Contributions are welcome! Here's how to contribute:
1. Fork the repository.
2. Create a feature branch:
   ```bash
   git checkout -b feature/YourFeature
   ```
3. Commit your changes:
   ```bash
   git commit -m "Add YourFeature"
   ```
4. Push the branch:
   ```bash
   git push origin feature/YourFeature
   ```
5. Submit a pull request.

---
# Credits

This project was a collaborative effort by a team of 10 Media Engineering students under the guidance of Dr. Mervat Abu-Elkheir, the course professor.

The team was led by Engineer Hadwa Pasha, who served as the product manager, ensuring smooth coordination and alignment of the project goals.

Team Members:

- Nourhan Ibrahim
- Karim Elesseily
- Abdelrahman Zidan 
- Seif Khaled
- Ahmed Hisham
- Maya Ahmed
- Ahmed Ashoub
- Mohamed Wael
- Reem Mohamed
- Mohamed Elsherif

### Resources
- [Resource 1](https://nodejs.org/en/download/)
- [Resource 2](https://www.mongodb.com/try/download/community)
- [Resource 3](https://uiverse.io/)
- [Resource 4](https://getbootstrap.com/)
- [Resource 5](https://www.mongodb.com/try/download/community)

---

# License

This project utilizes several third-party tools and s, each with its own licensing terms:

- **Stripe CLI:** Licensed under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). Permits use, modification, and distribution under the license terms.

- **Nodemailer:** Licensed under the [MIT License](https://nodemailer.com/about/license/).
- **Google Maps Platform:** Usage is subject to [Google's Terms of Service](https://developers.google.com/maps/terms-20180207).
- **Amadeus :** Access requires signing the Amadeus  license agreement. For more information, visit the [Amadeus  Certification Procedure](https://.dev.amadeus.net//Marketing/UserLab/CertificationProcedure.htm).

Please ensure compliance with each license when using these tools and s.

---

# Contact

- **Nourhan Ibrahim**: [LinkedIn](http://linkedin.com/in/nourhan-ibrahim-4243a0294) | [Email](mailto:nourhanmorad8@gmail.com)
- **Project Repository**: [GitHub Repo](https://github.com/Advanced-computer-lab-2024/Trip-Saviour-.git)

---
