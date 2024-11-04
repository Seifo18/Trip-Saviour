import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TermsAndConditions = () => {
  const [isChecked, setIsChecked] = useState(false);
  const navigate = useNavigate();

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
  };

  const handleProceed = () => {
    if (isChecked) {
      const user = JSON.parse(localStorage.getItem("user")); // Retrieve the user data
      const role = localStorage.getItem("selectedRole"); // Or use user.role if it’s part of the data

      if (role === "tourGuide") {
        navigate("/profile"); // Redirect to Tour Guide's profile
      } else if (role === "seller") {
        navigate("/seller-profile");
      } else if (role === "advertiser") {
        navigate("/advertiser-profile");
      } else {
        console.error("Unknown role");
      }
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <h2>Terms and Conditions</h2>
      <p>
        By using this platform, you agree to comply with and be bound by the following terms and conditions. Please review
        the terms carefully. If you do not agree with these terms, you should not use this website.
      </p>

      <h3>1. Acceptance of Agreement</h3>
      <p>
        You agree to the terms and conditions outlined in this Terms of Use Agreement with respect to our site. This
        Agreement constitutes the entire and only agreement between us and you, and supersedes all prior or
        contemporaneous agreements, representations, warranties, and understandings with respect to the site, the content,
        products, or services provided by or through the site.
      </p>

      <h3>2. Privacy Policy</h3>
      <p>
        We respect your privacy and permit you to control the treatment of your personal information. A complete
        statement of our current privacy policy can be found on our Privacy Policy page.
      </p>
    
      <div style={{ display: 'flex', alignItems: 'center', margin: '20px 0' }}>
  <label htmlFor="acceptTerms" style={{ margin: 0 }}>
    I agree to the terms and conditions
  </label>
  <input
    type="checkbox"
    id="acceptTerms"
    checked={isChecked}
    onChange={handleCheckboxChange}
    style={{ marginLeft: '0' }} 
  />
</div>



      <button onClick={handleProceed} disabled={!isChecked} style={{ padding: '10px 20px', fontSize: '16px' }}>
        Proceed
      </button>
    </div>
  );
};

export default TermsAndConditions;
