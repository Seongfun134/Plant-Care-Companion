import React, { useState, useRef } from "react";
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

// ==================== FERTILIZER OPTIONS ====================
const FERTILIZER_OPTIONS = [
  "Once every 1 week",
  "Once every 2 weeks",
  "Once every 3 weeks",
  "Once every 4 weeks",
  "Once every 5 weeks",
  "Once every 6 weeks",
  "Once every 8 weeks",
  "Once every 10 weeks",
  "Once every 12 weeks",
];

// ==================== ADD PLANT SECTION ====================
export const AddPlantSection = ({
  userPlants,
  onAddPlant,
  onUpdatePlant,
  onDeletePlant,
}) => {
  // ==================== STATE ====================
  const [newPlant, setNewPlant] = useState({
    name: "",
    img: "",
    desc: "",
    waterDesc: "",
    waterDesc2: "",
    locationDesc: "",
    locationDesc2: "",
    fertilizerDesc: "Once every 2 weeks",
  });
  // Is the user Dragging now or not
  const [isDragging, setIsDragging] = useState(false);
  // Is the user currently editing a plant or adding a new one
  const [editingIndex, setEditingIndex] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  // Upload a file or not upload the file

  const fileInputRef = useRef(null);
  const uploadAreaRef = useRef(null);

  // ==================== IMAGE UPLOAD HANDLER ====================\
  // The meaning of this function is when it upload the file , it will check if the file is an image or not ,if it img then is valid if it not then i will said invalid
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
  //it mean you can input your img into the add img border it create a function that can upload the img into a border
  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageUpload(file);
    }
  };
  // ==================== DRAG OVER HANDLER ====================
  //it mean when u download the img or jpg photo you can click and hold the photo and you can just drop inside the add img border
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Drag over detected");
    setIsDragging(true);
  };

  // ==================== DRAG LEAVE HANDLER ====================
  //if you dont want you also got option wheater you want upload the img or not depent on your option
  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Drag leave detected");
    setIsDragging(false);
  };

  // ==================== DROP HANDLER ====================
  //when you hold the img next you can drop by your own plant img inside the drap and drop border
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
  //it mean you can delete the img when it upload into the drag and drop upload border something like delete
  const handleClearImage = (e) => {
    e.stopPropagation();
    console.log("Clear image clicked");
    setNewPlant({ ...newPlant, img: null });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // ==================== UPLOAD AREA CLICK HANDLER ====================
  //
  const handleUploadAreaClick = () => {
    console.log("Upload area clicked");
    fileInputRef.current?.click();
  };

  // ==================== ADD NEW PLANT HANDLER ====================
  //it mean when it upload the img the img will be updated to the second website that i mention My-plant
  const addNewPlant = (e) => {
    e.preventDefault();

    if (!newPlant.img) {
      alert("Please upload a plant photo");
      return;
    }

    console.log("Plant being added:", newPlant.name);

    // Call parent callback
    if (onAddPlant) {
      onAddPlant(newPlant);
    }

    // Reset form
    resetForm();
  };

  // ==================== EDIT PLANT HANDLER ====================
  // when it updated wrong it can edit also for the all input
  const startEditPlant = (index) => {
    console.log("Starting edit for plant at index:", index);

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

    console.log("Updating plant at index:", editingIndex);

    // Call parent callback
    if (onUpdatePlant) {
      onUpdatePlant(editingIndex, newPlant);
    }

    // Reset form
    resetForm();
    setEditingIndex(null);
    setIsEditMode(false);

    alert("Plant updated successfully!");
  };

  // ==================== CANCEL EDIT HANDLER ====================
  const cancelEdit = () => {
    console.log("Edit cancelled");
    resetForm();
    setEditingIndex(null);
    setIsEditMode(false);
  };

  // ==================== DELETE PLANT HANDLER ====================
  const deletePlant = (index) => {
    if (window.confirm("Are you sure you want to delete this plant?")) {
      console.log("Deleting plant at index:", index);
      if (onDeletePlant) {
        onDeletePlant(index);
      }
    }
  };

  // ==================== RESET FORM ====================
  const resetForm = () => {
    setNewPlant({
      name: "",
      img: "",
      desc: "",
      waterDesc: "",
      waterDesc2: "",
      locationDesc: "",
      locationDesc2: "",
      fertilizerDesc: "Once every 2 weeks",
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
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
                    <img src={plant9} alt="upload-icon" />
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
              <strong>Pro tip:</strong> Copy an image and paste it directly into
              the upload area!
            </div>
          </div>

          {/* ==================== PLANT NAME ==================== */}
          {/* Input for new updated */}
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
              required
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
              required
            />
          </div>

          {/* ==================== WATER - MEDIUM POT ==================== */}
          <div className="form-group">
            <label htmlFor="waterMedium">Water Requirement - Medium Pot:</label>
            <input
              id="waterMedium"
              type="text"
              value={newPlant.waterDesc2}
              onChange={(e) =>
                setNewPlant({ ...newPlant, waterDesc2: e.target.value })
              }
              placeholder="e.g. 200-400ml weekly"
              required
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
              required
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
              required
            >
              <option value="">-- Select Best Spot --</option>
              {BEST_SPOT_OPTIONS.map((option, index) => (
                <option key={index} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* ==================== FERTILIZER SELECT ==================== */}
          <div className="form-group">
            <label htmlFor="fertilizer">Fertilizer Schedule:</label>
            <select
              id="fertilizer"
              value={newPlant.fertilizerDesc}
              onChange={(e) =>
                setNewPlant({ ...newPlant, fertilizerDesc: e.target.value })
              }
              className="form-select"
              required
            >
              <option value="">-- Select Fertilizer Schedule --</option>
              {FERTILIZER_OPTIONS.map((option, index) => (
                <option key={index} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* ==================== BUTTONS ==================== */}
          <div className="form-buttons">
            <button type="submit" className="add-btn">
              {isEditMode ? "Update Plant" : "Add Plant to Slider"}
            </button>
            {isEditMode && (
              <button type="button" className="cancel-btn" onClick={cancelEdit}>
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
  );
};

export default AddPlantSection;
