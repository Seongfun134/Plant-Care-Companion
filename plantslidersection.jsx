import React, { useState } from "react";
import plant1 from "./assets/Plant1.webp";
import plant2 from "./assets/Plant3.webp";
import plant3 from "./assets/Plant4.webp";
import plant4 from "./assets/download (33).png";
import plant5 from "./assets/download (35).png";
import plant6 from "./assets/download (36).png";
import plant7 from "./assets/Location-pin-icon-free-png.png";
import plant8 from "./assets/download (37).png";

// ==================== DEFAULT PLANTS DATA ====================
const DEFAULT_PLANTS = [
  {
    img: plant1,
    name: "Pilea depressa (Baby Tears Plants)",
    desc: "18°C – 26°C",
    waterDesc: "Small Pots: 50-80ml",
    waterDesc2: "Medium pots:  100–150 ml",
    locationDesc: " East Facing window",
    locationDesc2: "North Facing Window",
    fertilizerDesc: "Once every 2–4 weeks",
  },
  {
    img: plant2,
    name: "Variegated Indoor Plant (Pothos-style)",
    desc: "18°C – 30°C",
    waterDesc: "Small Pots: 100-250ml",
    waterDesc2: "Medium pots:  250–500 ml",
    locationDesc: " East-facing window",
    locationDesc2: "North Facing Window",
    fertilizerDesc: "Once every 2–4 weeks",
  },
  {
    img: plant3,
    name: "Marble Queen Pothos",
    desc: "18 – 27°C",
    waterDesc: "Small Pots: 100-200ml",
    waterDesc2: "Medium pots:  200–400 ml",
    locationDesc: " East-facing window",
    locationDesc2: "West Facing Window",
    fertilizerDesc: "Once every 4 weeks",
  },
];

// ==================== PLANT SLIDER SECTION ====================
export const PlantSliderSection = ({ plants, onPlantsChange }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState("");

  // ==================== NEXT SLIDE ====================
  //something like an array 
  const nextSlide = () => {
    const next = (currentIndex + 1) % plants.length;
    setPrevIndex(currentIndex);
    setSlideDirection("slide-next");

    setTimeout(() => {
      setCurrentIndex(next);
      setSlideDirection("");
    }, 100);
  };

  // ==================== PREVIOUS SLIDE ====================
  const prevSlide = () => {
    const prev = (currentIndex - 1 + plants.length) % plants.length;
    setPrevIndex(currentIndex);
    setSlideDirection("slide-prev");

    setTimeout(() => {
      setCurrentIndex(prev);
      setSlideDirection("");
    }, 120);
  };

  return (
    <section id="my-plant">
      <div className="plant-section">
        {/* ==================== SLIDER ====================*/}
        <div className="slider">
          <button onClick={prevSlide}>{"<"}</button>
          <div className="slider-container">
            <img
              src={plants[prevIndex].img}
              alt="plant-old"
              className={`slider-image old${
                slideDirection ? " " + slideDirection : ""
              }`}
            />
            <img
              src={plants[currentIndex].img}
              alt="plant-new"
              className="slider-image new"
            />
          </div>
          <button onClick={nextSlide}>{">"}</button>
        </div>

        {/* ==================== PLANT INFORMATION ====================*/}
        <div className="plant-text">
          {/* Plant Name */}
          <div className="plant">
            <img src={plant4} alt="plant-icon" />
            <h2 id="Current-Plant">{plants[currentIndex].name}</h2>
          </div>

          {/* Row 1: Sun & Water */}
          <div className="Combine">
            <div className="SunRise">
              <div className="Sun">
                <img src={plant5} alt="sun-icon" />
              </div>
              <div className="Requirement">
                <h2>Sun Requirement</h2>
                <p id="Next">
                  {plants[currentIndex].desc
                    ? plants[currentIndex].desc
                    : "You forgot to input the requirement data"}
                </p>
              </div>
            </div>

            <div className="SunRiseone">
              <div className="Sunone">
                <img src={plant6} alt="water-icon" />
              </div>
              <div className="Requirementone">
                <h2>Water Requirement</h2>
                <p id="Water">
                  {plants[currentIndex].waterDesc
                    ? plants[currentIndex].waterDesc.startsWith("Small Pots:")
                      ? plants[currentIndex].waterDesc
                      : `Small Pots: ${plants[currentIndex].waterDesc}`
                    : "You forgot to input the requirement data"}
                </p>
                <p id="Waterone">
                  {plants[currentIndex].waterDesc2
                    ? plants[currentIndex].waterDesc2.startsWith("Medium pots:")
                      ? plants[currentIndex].waterDesc2
                      : `Medium pots: ${plants[currentIndex].waterDesc2}`
                    : "You forgot to input the requirement data"}
                </p>
              </div>
            </div>
          </div>

          {/* Row 2: Location & Fertilizer */}
          <div className="Combine">
            <div className="SunRisetwo">
              <div className="Suntwo">
                <img src={plant7} alt="location-icon" />
              </div>
              <div className="Requirementtwo">
                <h2>Best Spot</h2>
                <p>
                  {plants[currentIndex].locationDesc
                    ? plants[currentIndex].locationDesc
                    : "You forgot to input the requirement data"}
                </p>
                <p>
                  {plants[currentIndex].locationDesc2
                    ? plants[currentIndex].locationDesc2
                    : "You forgot to input the requirement data"}
                </p>
              </div>
            </div>

            <div className="SunRisethree">
              <div className="Sunthree">
                <img id="Sunthree-img" src={plant8} alt="fertilizer-icon" />
              </div>
              <div className="Requirementthree">
                <h2>Fertilizer</h2>
                <p>
                  {plants[currentIndex].fertilizerDesc
                    ? plants[currentIndex].fertilizerDesc
                    : "You forgot to input the requirement data"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { DEFAULT_PLANTS };
export default PlantSliderSection;
