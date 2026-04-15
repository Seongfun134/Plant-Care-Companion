import React from "react";
import { Link } from "react-router-dom";
import plantImg from "./assets/Plant2.jpg";
import plantImg2 from "./assets/planting.jpg";

// ==================== NAVBAR & HERO SECTION ====================
export const NavbarHeroSection = ({ hideHero = false }) => {
  return (
    <>
      {/* ==================== NAVBAR ==================== */}
      <nav className="Navbar">
        <img className="Plant" src={plantImg} alt="Plant" />
        <div className="Nav-link">
          <Link to="/">Home</Link>
          <Link to="/my-plant">My-Plant</Link>
          <Link to="/add-new-plant">Add New Plant</Link>
        </div>
      </nav>

      {/* ==================== HERO / BACKGROUND SECTION ==================== */}
      {!hideHero && (
        <section id="background">
          <div className="Companions">
            <div className="Welcome">
              <h2>
                Welcome to <br /> Plant Care Companion
              </h2>
              <p>
                Plant Care Companion a simple and friendly space designed to help
                you grow, <br /> track, and love your plants with confidence.
              </p>
              <Link to="/my-plant"><button id="Start">My-Plant</button></Link>
              <Link to="/add-new-plant"><button id="Learn">Add New Plant</button></Link>
            </div>
            <div className="Planting">
              <img src={plantImg2} alt="Plant" />
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default NavbarHeroSection;
