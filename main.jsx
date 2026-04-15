import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import NavbarHeroSection from "./navbarherosection";
import PlantSliderSection, { DEFAULT_PLANTS } from "./plantslidersection";
import AddPlantSection from "./addplantsection";

// ==================== HOME PAGE ====================
function HomePage() {
  return <NavbarHeroSection />;
}

// ==================== MY PLANT PAGE ====================
function MyPlantPage({ plants, setPlants }) {
  return (
    <div>
      <NavbarHeroSection hideHero />
      <PlantSliderSection plants={plants} onPlantsChange={setPlants} />
    </div>
  );
}

// ==================== ADD NEW PLANT PAGE ====================
function AddNewPlantPage({ userPlants, onAddPlant, onUpdatePlant, onDeletePlant }) {
  return (
    <div>
      <NavbarHeroSection hideHero />
      <AddPlantSection
        userPlants={userPlants}
        onAddPlant={onAddPlant}
        onUpdatePlant={onUpdatePlant}
        onDeletePlant={onDeletePlant}
      />
    </div>
  );
}

// ==================== MAIN APP ====================
function App() {
  const [plants, setPlants] = useState(DEFAULT_PLANTS);
  const [userPlants, setUserPlants] = useState([]);

  const handleAddPlant = (newPlant) => {
    setPlants((prev) => [...prev, newPlant]);
    setUserPlants((prev) => [...prev, newPlant]);
  };

  const handleUpdatePlant = (index, updatedPlant) => {
    setUserPlants((prev) => prev.map((p, i) => (i === index ? updatedPlant : p)));
    const realIndex = DEFAULT_PLANTS.length + index;
    setPlants((prev) => prev.map((p, i) => (i === realIndex ? updatedPlant : p)));
  };

  const handleDeletePlant = (index) => {
    setUserPlants((prev) => prev.filter((_, i) => i !== index));
    const realIndex = DEFAULT_PLANTS.length + index;
    setPlants((prev) => prev.filter((_, i) => i !== realIndex));
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/my-plant"
          element={<MyPlantPage plants={plants} setPlants={setPlants} />}
        />
        <Route
          path="/add-new-plant"
          element={
            <AddNewPlantPage
              userPlants={userPlants}
              onAddPlant={handleAddPlant}
              onUpdatePlant={handleUpdatePlant}
              onDeletePlant={handleDeletePlant}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
