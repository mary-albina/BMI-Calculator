// server.js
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

// Serve static frontend (index.html)
app.use(express.static(path.join(__dirname, "public")));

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

  const bmi = weightKg / (heightM * heightM);
  let category = "";

  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 25) category = "Normal weight";
  else if (bmi < 30) category = "Overweight";
  else category = "Obesity";

  res.json({ bmi: bmi.toFixed(1), category });
});
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
