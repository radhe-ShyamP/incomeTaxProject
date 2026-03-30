const router = require("express").Router();
const Quote = require("../models/Quote");

// ADD QUOTE
router.post("/add", async (req, res) => {
  try {
    const quote = new Quote(req.body);
    await quote.save();
    res.json({ success: true, data: quote });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL QUOTES
router.get("/all", async (req, res) => {
  try {
    const quotes = await Quote.find();
    res.json(quotes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE QUOTE
router.delete("/:id", async (req, res) => {
  try {
    await Quote.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;