const { InvestorPreference } = require("../models");

exports.savePreferences = async (req, res) => {
  try {
    const existing = await InvestorPreference.findOne({
      where: { UserId: req.user.id },
    });

    if (existing) {
      const updated = await existing.update(req.body);
      return res.json(updated);
    }

    const preference = await InvestorPreference.create({
      ...req.body,
      UserId: req.user.id,
    });

    res.status(201).json(preference);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyPreferences = async (req, res) => {
  try {
    const preference = await InvestorPreference.findOne({
      where: { UserId: req.user.id },
    });

    if (!preference) {
      return res.status(404).json({ message: "Preferences not found" });
    }

    res.json(preference);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
