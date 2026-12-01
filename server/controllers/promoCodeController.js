const PromoCode = require("../models/PromoCode");
const Tourist = require("../models/Tourist");
const nodemailer = require("nodemailer");

const checkIfTouristHasPromoCode = async (touristId) => {
  const promoCode = await PromoCode.findOne({ touristId });
  if (promoCode) {
    return true;
  } else {
    return false;
  }
};
// Create a new promo code
exports.createPromoCode = async (req, res) => {
  try {
    const { code, discount, expiryDate, usageLimit } = req.body;

    // Validate inputs
    if (!code || !discount || !expiryDate) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Check if the promo code already exists
    const existingPromoCode = await PromoCode.findOne({ code });
    if (existingPromoCode) {
      return res.status(400).json({ message: "Promo code already exists." });
    }

    // Create and save the promo code
    const promoCode = new PromoCode({
      code,
      discount,
      expiryDate,
      usageLimit,
    });
    await promoCode.save();

    res
      .status(201)
      .json({ message: "Promo code created successfully.", promoCode });
  } catch (error) {
    res.status(500).json({ message: "Error creating promo code.", error });
  }
};

// New Function: Send Birthday Promo Codes
exports.sendBirthdayPromoCodes = async (req, res) => {
  try {
    // Step 1: Find tourists whose birthday is today
    const today = new Date();
    const touristsWithBirthday = await Tourist.find({
      $expr: {
        $and: [
          { $eq: [{ $dayOfMonth: "$date_of_birth" }, today.getDate()] },
          { $eq: [{ $month: "$date_of_birth" }, today.getMonth() + 1] },
        ],
      },
    });

    if (touristsWithBirthday.length === 0) {
      return res
        .status(200)
        .json({ message: "No tourists with birthdays today." });
    }

    // Step 2: Loop through tourists and create promo codes
    const createdPromoCodes = [];
    let alreadyHasPromoCode;
    for (const tourist of touristsWithBirthday) {
      alreadyHasPromoCode = await checkIfTouristHasPromoCode(tourist._id);
      if (!alreadyHasPromoCode) {
        const promoCode = new PromoCode({
          code: `BDAY-${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
          discount: 20, // Example discount
          expiryDate: new Date(
            today.getFullYear(),
            today.getMonth() + 1,
            today.getDate()
          ), // 1 month validity
          touristId: tourist._id, // Link to the tourist
        });

        await promoCode.save();
        createdPromoCodes.push(promoCode);

        // Step 3: Send the promo code via email
        await sendPromoCodeEmail(
          tourist.email,
          promoCode.code,
          promoCode.discount
        );
      }
    }
    res.status(200).json({
      message: "Birthday promo codes sent successfully.",
      promoCodes: createdPromoCodes,
    });
  } catch (error) {
    console.error("Error sending birthday promo codes:", error);
    res
      .status(500)
      .json({ message: "Failed to send birthday promo codes.", error });
  }
};

// Helper Function: Send Email with Promo Code
const sendPromoCodeEmail = async (email, promoCode, discount) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // Replace with your email
        pass: process.env.EMAIL_PASS, // Replace with your email password or app-specific password
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Happy Birthday! Here's Your Promo Code 🎉",
      text: `Happy Birthday! As a special gift, here's a promo code just for you: ${promoCode}. Enjoy a ${discount}% discount on anything on our website!`,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Promo code email sent to ${email}`);
  } catch (error) {
    console.error("Error sending promo code email:", error);
  }
};

// Fetch all promo codes for a specific tourist
exports.getPromoCodesForTourist = async (req, res) => {
  try {
    const { touristId } = req.params;

    // Fetch all promo codes associated with this tourist
    const promoCodes = await PromoCode.find({ touristId });

    if (!promoCodes || promoCodes.length === 0) {
      return res
        .status(404)
        .json({ message: "No promo codes found for this tourist." });
    }

    res
      .status(200)
      .json({ message: "Promo codes retrieved successfully.", promoCodes });
  } catch (error) {
    console.error("Error fetching promo codes for tourist:", error);
    res.status(500).json({ message: "Failed to fetch promo codes.", error });
  }
};
