import React from "react";
import "./Footer.css";
import yt from '../../assets/youtube_icon.png'
import fb from '../../assets/facebook_icon.png'
import insta from '../../assets/instagram_icon.png'
import twitter from "../../assets/twitter_icon.png";

function Footer() {
  return (
    <div className="footer">
      {/* 🔥 Social Icons */}
      <div className="footer-icons">
        <img src={fb} alt="hai" />
        <img src={insta}alt="" />
        <img src={twitter} alt="" />
        <img src={yt} alt="" />
      </div>

      {/* 🔥 Links Grid */}
      <div className="footer-links">
        <ul>
          <li>Audio Description</li>
          <li>Investor Relations</li>
          <li>Legal Notices</li>
        </ul>

        <ul>
          <li>Help Centre</li>
          <li>Jobs</li>
          <li>Cookie Preferences</li>
        </ul>

        <ul>
          <li>Gift Cards</li>
          <li>Terms of Use</li>
          <li>Corporate Information</li>
        </ul>

        <ul>
          <li>Media Centre</li>
          <li>Privacy</li>
          <li>Contact Us</li>
        </ul>
      </div>

      {/* 🔥 Bottom */}
      <p className="footer-bottom">© 1997–2026 Netflix, Inc.</p>
    </div>
  );
}

export default Footer;
