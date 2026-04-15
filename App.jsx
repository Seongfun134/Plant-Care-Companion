import React, { useState, useRef } from "react";
import "./App.css";
import plantImg from "./assets/Plant2.jpg";
import plantImg2 from "./assets/planting.jpg";
import plant1 from "./assets/Plant1.webp";
import plant2 from "./assets/Plant3.webp";
import plant3 from "./assets/Plant4.webp";
import plant4 from "./assets/download (33).png";
import plant5 from "./assets/download (35).png";
import plant6 from "./assets/download (36).png";
import plant7 from "./assets/Location-pin-icon-free-png.png";
import plant8 from "./assets/download (37).png";
import plant9 from "./assets/download (38).png";

// ==================== BEST SPOT OPTIONS ====================
const BEST_SPOT_OPTIONS = [
  "East Facing Window",
  "West Facing Window",
  "North Facing Window",
  "South Facing Window",
  "Bright Indirect Light",
  "Direct Sunlight",
  "Partial Shade",
  "Full Shade",
  "Bathroom (High Humidity)",
  "Kitchen Windowsill",
  "Balcony / Outdoor",
  "Bedroom Corner",
  "Living Room Corner",
  "Under Grow Light",
];

function App() {
  // 🔥 slider logic
  const [plants, setPlants] = useState([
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
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState("");
  const [newPlant, setNewPlant] = useState({
    name: "",
    img: "",
    desc: "",
    waterDesc: "",
    waterDesc2: "",
    locationDesc: "",
    locationDesc2: "",
    fertilizerDesc: "",
  });

  const [isDragging, setIsDragging] = useState(false);
  const [userPlants, setUserPlants] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const fileInputRef = useRef(null);
  const uploadAreaRef = useRef(null);

  const DEFAULT_PLANT_COUNT = 3;

  // ==================== SLIDER FUNCTIONS ====================
  const nextSlide = () => {
    const next = (currentIndex + 1) % plants.length;
    setPrevIndex(currentIndex);
    setSlideDirection("slide-next");

    setTimeout(() => {
      setCurrentIndex(next);
      setSlideDirection("");
    }, 100);
  };

  const prevSlide = () => {
    const prev = (currentIndex - 1 + plants.length) % plants.length;
    setPrevIndex(currentIndex);
    setSlideDirection("slide-prev");

    setTimeout(() => {
      setCurrentIndex(prev);
      setSlideDirection("");
    }, 100);
  };

  // ==================== IMAGE UPLOAD HANDLER ====================
  const handleImageUpload = (file) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setNewPlant({ ...newPlant, img: e.target.result });
      };
      reader.readAsDataURL(file);
    } else {
      alert("Please select a valid image file");
    }
  };

  // ==================== FILE INPUT HANDLER ====================
  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  // ==================== DRAG OVER HANDLER ====================
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Drag over detected");
    setIsDragging(true);
  };

  // ==================== DRAG LEAVE HANDLER ====================
  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Drag leave detected");
    setIsDragging(false);
  };

  // ==================== DROP HANDLER ====================
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Drop detected");
    setIsDragging(false);

    const files = e.dataTransfer.files;

    if (files && files.length > 0) {
      const file = files[0];
      console.log("File dropped:", file.name, file.type);
      handleImageUpload(file);
    }
  };

  // ==================== PASTE HANDLER ====================
  const handlePaste = (e) => {
    e.preventDefault();
    console.log("Paste detected");

    const items = e.clipboardData.items;
    console.log("Clipboard items:", items.length);

    for (let item of items) {
      console.log("Clipboard item type:", item.type);

      if (item.type.startsWith("image/")) {
        const file = item.getAsFile();
        console.log("Image file from paste:", file.name);
        handleImageUpload(file);
        break;
      }
    }
  };

  // ==================== CLEAR IMAGE HANDLER ====================
  const handleClearImage = (e) => {
    e.stopPropagation();
    console.log("Clear image clicked");
    setNewPlant({ ...newPlant, img: null });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // ==================== UPLOAD AREA CLICK HANDLER ====================
  const handleUploadAreaClick = () => {
    console.log("Upload area clicked");
    fileInputRef.current?.click();
  };

  // ==================== ADD NEW PLANT HANDLER ====================
  const addNewPlant = (e) => {
    e.preventDefault();

    if (!newPlant.img) {
      alert("Please upload a plant photo");
      return;
    }

    if (!newPlant.name.trim()) {
      alert("Please enter a plant name");
      return;
    }

    console.log("Plant being added:", newPlant.name);

    setPlants([...plants, newPlant]);
    setUserPlants([...userPlants, newPlant]);

    setNewPlant({
      name: "",
      img: "",
      desc: "",
      waterDesc: "",
      waterDesc2: "",
      locationDesc: "",
      locationDesc2: "",
      fertilizerDesc: "",
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // ==================== EDIT PLANT HANDLER ====================
  const startEditPlant = (index) => {
    console.log("Starting edit for plant at index:", index);

    // Set the plant data to edit in the form
    const plantToEdit = userPlants[index];
    setNewPlant({
      name: plantToEdit.name,
      img: plantToEdit.img,
      desc: plantToEdit.desc,
      waterDesc: plantToEdit.waterDesc,
      waterDesc2: plantToEdit.waterDesc2,
      locationDesc: plantToEdit.locationDesc,
      locationDesc2: plantToEdit.locationDesc2,
      fertilizerDesc: plantToEdit.fertilizerDesc,
    });

    // Set edit mode and index
    setEditingIndex(index);
    setIsEditMode(true);

    // Scroll to form
    const form = document.getElementById("add-plant");
    if (form) {
      form.scrollIntoView({ behavior: "smooth" });
    }
  };

  // ==================== UPDATE PLANT HANDLER ====================
  const updatePlant = (e) => {
    e.preventDefault();

    if (!newPlant.img) {
      alert("Please upload a plant photo");
      return;
    }

    if (!newPlant.name.trim()) {
      alert("Please enter a plant name");
      return;
    }

    console.log("Updating plant at index:", editingIndex);

    // Update in userPlants
    const updatedUserPlants = userPlants.map((plant, i) =>
      i === editingIndex ? newPlant : plant,
    );
    setUserPlants(updatedUserPlants);

    // Update in plants (for slider)
    const realIndex = DEFAULT_PLANT_COUNT + editingIndex;
    const updatedPlants = plants.map((plant, i) =>
      i === realIndex ? newPlant : plant,
    );
    setPlants(updatedPlants);

    // Reset form
    setNewPlant({
      name: "",
      img: "",
      desc: "",
      waterDesc: "",
      waterDesc2: "",
      locationDesc: "",
      locationDesc2: "",
      fertilizerDesc: "",
    });

    setEditingIndex(null);
    setIsEditMode(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    alert("Plant updated successfully!");
  };

  // ==================== CANCEL EDIT HANDLER ====================
  const cancelEdit = () => {
    console.log("Edit cancelled");
    setNewPlant({
      name: "",
      img: "",
      desc: "",
      waterDesc: "",
      waterDesc2: "",
      locationDesc: "",
      locationDesc2: "",
      fertilizerDesc: "",
    });
    setEditingIndex(null);
    setIsEditMode(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // ==================== DELETE PLANT HANDLER ====================
  const deletePlant = (index) => {
    if (window.confirm("Are you sure you want to delete this plant?")) {
      console.log("Deleting plant at index:", index);
      const updatedPlants = plants.filter((_, i) => i !== index);
      const updatedUserPlants = userPlants.filter((_, i) => i !== index);
      setPlants(updatedPlants);
      setUserPlants(updatedUserPlants);
    }
  };

  return (
    <div>
      <nav className="Navbar">
        <img className="Plant" src={plantImg} alt="Plant" />
        <div className="Nav-link">
          <a href="#home">Home</a>
          <a href="#my-plant">My-Plant</a>
          <a href="#about">About</a>
        </div>
      </nav>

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
            <button id="Start">Get Started</button>
            <button id="Learn">Learn More</button>
          </div>
          <div className="Planting">
            <img src={plantImg2} alt="Plant" />
          </div>
        </div>
      </section>

      <section id="my-plant">
        <div className="plant-section">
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

          <div className="plant-text">
            <div className="plant">
              <img src={plant4} alt="plant-icon" />
              <h2 id="Current-Plant">{plants[currentIndex].name}</h2>
            </div>

            <div className="Combine">
              <div className="SunRise">
                <div className="Sun">
                  <img src={plant5} alt="sun-icon" />
                </div>
                <div className="Requirement">
                  <h2>Sun Requirement</h2>
                  <p id="Next">{plants[currentIndex].desc}</p>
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
                      : "Small Pots: -"}
                  </p>
                  <p id="Waterone">
                    {plants[currentIndex].waterDesc2
                      ? plants[currentIndex].waterDesc2.startsWith("Medium pots:")
                        ? plants[currentIndex].waterDesc2
                        : `Medium pots: ${plants[currentIndex].waterDesc2}`
                      : "Medium pots: -"}
                  </p>
                </div>
              </div>
            </div>

            <div className="Combine">
              <div className="SunRisetwo">
                <div className="Suntwo">
                  <img src={plant7} alt="location-icon" />
                </div>
                <div className="Requirementtwo">
                  <h2>Best Spot</h2>
                  <p>{plants[currentIndex].locationDesc}</p>
                  <p>{plants[currentIndex].locationDesc2}</p>
                </div>
              </div>

              <div className="SunRisethree">
                <div className="Sunthree">
                  <img id="Sunthree-img" src={plant8} alt="fertilizer-icon" />
                </div>
                <div className="Requirementthree">
                  <h2>Fertilizer</h2>
                  <p>{plants[currentIndex].fertilizerDesc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 3: ADD NEW PLANT ==================== */}
      <section id="add-plant">
        <div className="add-plant-container">
          <h2>{isEditMode ? "Edit Plant" : "Add New Plant"}</h2>

          <form
            onSubmit={isEditMode ? updatePlant : addNewPlant}
            className="add-plant-form"
          >
            {/* ==================== DRAG-AND-DROP UPLOAD AREA ==================== */}
            <div className="form-group">
              <label htmlFor="Photo" className="upload-label">
                Plant Photo (Required):
              </label>

              <div
                ref={uploadAreaRef}
                id="Photo"
                className={`upload-area ${isDragging ? "dragging" : ""}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onPaste={handlePaste}
                onClick={handleUploadAreaClick}
                tabIndex="0"
                role="button"
                aria-label="Upload plant photo by clicking or dragging"
              >
                {!newPlant.img ? (
                  <div className="upload-placeholder">
                    <div className="upload-icon">
                      <img src={plant9} alt="" />
                    </div>
                    <div className="upload-text">Add Image</div>
                    <div className="upload-subtext">
                      Drag, click, or paste an image
                    </div>
                  </div>
                ) : (
                  <div className="image-preview-wrapper">
                    <img
                      src={newPlant.img}
                      alt="Plant preview"
                      className="image-preview"
                    />
                    <button
                      type="button"
                      className="clear-button"
                      onClick={handleClearImage}
                      title="Remove image"
                      aria-label="Remove uploaded image"
                    >
                      ×
                    </button>
                  </div>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="file-input-hidden"
                aria-hidden="true"
              />

              <div className="tip-box">
                <strong>Pro tip:</strong> Copy an image and paste it directly
                into the upload area!
              </div>
            </div>

            {/* ==================== PLANT NAME ==================== */}
            <div className="form-group">
              <label htmlFor="plantName">Plant Name (Required):</label>
              <input
                id="plantName"
                type="text"
                value={newPlant.name}
                onChange={(e) =>
                  setNewPlant({ ...newPlant, name: e.target.value })
                }
                required
                placeholder="e.g. Snake Plant"
              />
            </div>

            {/* ==================== SUN REQUIREMENT ==================== */}
            <div className="form-group">
              <label htmlFor="sunReq">Sun Requirement:</label>
              <input
                id="sunReq"
                type="text"
                value={newPlant.desc}
                onChange={(e) =>
                  setNewPlant({ ...newPlant, desc: e.target.value })
                }
                placeholder="e.g. Bright indirect light"
              />
            </div>

            {/* ==================== WATER - SMALL POT ==================== */}
            <div className="form-group">
              <label htmlFor="waterSmall">Water Requirement - Small Pot:</label>
              <input
                id="waterSmall"
                type="text"
                value={newPlant.waterDesc}
                onChange={(e) =>
                  setNewPlant({ ...newPlant, waterDesc: e.target.value })
                }
                placeholder="e.g. 100-200ml weekly"
              />
            </div>

            {/* ==================== WATER - MEDIUM POT ==================== */}
            <div className="form-group">
              <label htmlFor="waterMedium">
                Water Requirement - Medium Pot:
              </label>
              <input
                id="waterMedium"
                type="text"
                value={newPlant.waterDesc2}
                onChange={(e) =>
                  setNewPlant({ ...newPlant, waterDesc2: e.target.value })
                }
                placeholder="e.g. 200-400ml weekly"
              />
            </div>

            {/* ==================== BEST LOCATION LINE 1 ==================== */}
            <div className="form-group">
              <label htmlFor="locationLine1">Best Spot Line 1:</label>
              <select
                id="locationLine1"
                value={newPlant.locationDesc}
                onChange={(e) =>
                  setNewPlant({ ...newPlant, locationDesc: e.target.value })
                }
                className="form-select"
              >
                <option value="">-- Select Best Spot --</option>
                {BEST_SPOT_OPTIONS.map((option, index) => (
                  <option key={index} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {/* ==================== BEST LOCATION LINE 2 ==================== */}
            <div className="form-group">
              <label htmlFor="locationLine2">Best Spot Line 2:</label>
              <select
                id="locationLine2"
                value={newPlant.locationDesc2}
                onChange={(e) =>
                  setNewPlant({ ...newPlant, locationDesc2: e.target.value })
                }
                className="form-select"
              >
                <option value="">-- Select Best Spot --</option>
                {BEST_SPOT_OPTIONS.map((option, index) => (
                  <option key={index} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {/* ==================== FERTILIZER ==================== */}
            <div className="form-group">
              <label htmlFor="fertilizer">Fertilizer:</label>
              <input
                id="fertilizer"
                type="text"
                value={newPlant.fertilizerDesc}
                onChange={(e) =>
                  setNewPlant({ ...newPlant, fertilizerDesc: e.target.value })
                }
                placeholder="e.g. Once every 4 weeks"
              />
            </div>

            {/* ==================== BUTTONS ==================== */}
            <div className="form-buttons">
              <button type="submit" className="add-btn">
                {isEditMode ? "Update Plant" : "Add Plant to Slider"}
              </button>
              {isEditMode && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={cancelEdit}
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>

          {/* ==================== DELETE & EDIT SECTION ==================== */}
          {userPlants && userPlants.length > 0 && (
            <div className="added-plants-list">
              <h3>Your Added Plants</h3>
              {userPlants.map((plant, i) => {
                return (
                  <div key={i} className="added-plant-item">
                    <img
                      src={plant.img}
                      alt={plant.name}
                      className="added-plant-thumb"
                    />
                    <span className="added-plant-name">{plant.name}</span>
                    <div className="plant-actions">
                      <button
                        type="button"
                        className="edit-btn"
                        onClick={() => startEditPlant(i)}
                        title={`Edit ${plant.name}`}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="delete-btn"
                        onClick={() => deletePlant(i)}
                        title={`Delete ${plant.name}`}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default App;
