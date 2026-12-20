const express = require("express");
const router = express.Router();

const multer = require("multer");
const upload = multer({ dest: "uploads/" });

const Complaint = require("../models/Complaint");


// ✅ POST complaint (with validation)
router.post("/complaints", upload.single("image"), async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    // 🔥 VALIDATION (correct place)
    if (!req.body.address || !req.body.description || !req.body.category) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const complaint = await Complaint.create({
      address: req.body.address,
      description: req.body.description,
      category: req.body.category,
      image: req.file ? req.file.path : null,
      status: "Pending"
    });

    res.status(201).json({
      success: true,
      message: "Complaint registered successfully",
      complaint
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});


// ✅ GET all complaints
router.get("/complaints", async (req, res) => {
  try {
    const complaints = await Complaint.find();
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ success: false });
  }
});


// ✅ DELETE complaint
router.delete("/complaints/:id", async (req, res) => {
  try {
    const deleted = await Complaint.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json({ success: true, message: "Deleted permanently" });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});


// ✅ UPDATE complaint (edit)
router.put("/complaints/:id", async (req, res) => {
  try {

    // 🔥 VALIDATION HERE ALSO
    if (!req.body.address || !req.body.description || !req.body.category) {
      return res.status(400).json({
        success: false,
        message: "All fields required"
      });
    }

    const updated = await Complaint.findByIdAndUpdate(
      req.params.id,
      {
        address: req.body.address,
        description: req.body.description,
        category: req.body.category
      },
      { new: true }
    );

    res.json({ success: true, updated });

  } catch (err) {
    res.status(500).json({ success: false });
  }
});


// ✅ UPDATE STATUS
router.put("/complaints/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    const updated = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json({ success: true, updated });

  } catch (err) {
    res.status(500).json({ success: false });
  }
});


module.exports = router;