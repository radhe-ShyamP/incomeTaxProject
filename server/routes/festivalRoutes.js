const router = require("express").Router();
const Festival = require("../models/Festival");

// ADD FESTIVAL
router.post("/add", async (req, res) => {
  try {
    const fest = new Festival(req.body);
    await fest.save();
    res.json({ success: true, data: fest });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL FESTIVALS
router.get("/all", async (req, res) => {
  try {
    const data = await Festival.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE FESTIVAL
router.delete("/:id", async (req, res) => {
  try {
    await Festival.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;