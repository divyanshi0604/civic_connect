const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
require("dotenv").config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
const complaintRoutes = require("./routes/complaintRoutes");


app.use("/api", authRoutes);
app.use("/api", complaintRoutes);

// STEP 3: ADD DEBUG ROUTE (VERY IMPORTANT)
app.get("/api/test", (req, res) => {
  res.json({ message: "API working" });
});

app.get("/", (req, res) => {
  res.send("API Running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
