const router = require("express").Router();
const Settings = require("../models/Settings");

// GET SETTINGS
router.get("/", async (req, res) => {
  try {
    let settings = await Settings.findOne();

    // if not exist → create default
    if (!settings) {
      settings = new Settings({
        showBirthdays: true,
        showAnniversaries: true,
        showFestivals: true,
        showQuotes: true
      });
      await settings.save();
    }

    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE SETTINGS
router.post("/update", async (req, res) => {
  try {
    let settings = await Settings.findOne();

    if (!settings) {
      settings = new Settings(req.body);
    } else {
      Object.assign(settings, req.body);
    }

    await settings.save();

    res.json({ success: true, data: settings });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;