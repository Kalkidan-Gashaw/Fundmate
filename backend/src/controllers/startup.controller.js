const { Startup } = require("../models");

exports.createStartup = async (req, res) => {
  try {
    const existing = await Startup.findOne({
      where: { UserId: req.user.id },
    });

    if (existing) {
      return res.status(400).json({ message: "Startup already exists" });
    }

    const startup = await Startup.create({
      ...req.body,
      UserId: req.user.id,
    });

    res.status(201).json(startup);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyStartup = async (req, res) => {
  try {
    const startup = await Startup.findOne({
      where: { UserId: req.user.id },
    });

    if (!startup) {
      return res.status(404).json({ message: "Startup not found" });
    }

    res.json(startup);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
