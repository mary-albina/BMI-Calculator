import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;

// Handle __dirname with ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json());

// Serve static files directly from the current folder
app.use(express.static(__dirname));

// API endpoint for BMI calculation
app.post("/api/calculate-bmi", (req, res) => {
  const { weight, weightUnit, height, heightUnit, heightFt, heightIn } = req.body;

  if (!weight || (!height && !heightFt)) {
    return res.status(400).json({ error: "Invalid input" });
  }

  // Convert to kg and meters
  const weightKg = weightUnit === "lbs" ? weight * 0.453592 : weight;
  let heightM;

  if (heightUnit === "cm") {
    heightM = height / 100;
  } else {
    const ft = parseFloat(heightFt) || 0;
    const inch = parseFloat(heightIn) || 0;
    heightM = (ft * 12 + inch) * 0.0254;
  }

  if (heightM <= 0) {
    return res.status(400).json({ error: "Height must be greater than zero" });
  }

