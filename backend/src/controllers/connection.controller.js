const { ConnectionRequest, Startup } = require("../models");

exports.sendRequest = async (req, res) => {
  try {
    const { startupId } = req.body;

    const startup = await Startup.findByPk(startupId);
    if (!startup) {
      return res.status(404).json({ message: "Startup not found" });
    }

    const existing = await ConnectionRequest.findOne({
      where: {
        investorId: req.user.id,
        StartupId: startupId,
      },
    });

    if (existing) {
      return res.status(400).json({ message: "Request already sent" });
    }

    const request = await ConnectionRequest.create({
      investorId: req.user.id,
      StartupId: startupId,
    });

    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRequestsForEntrepreneur = async (req, res) => {
  try {
    const startup = await Startup.findOne({
      where: { UserId: req.user.id },
    });

    if (!startup) {
      return res.status(404).json({ message: "Startup not found" });
    }

    const requests = await ConnectionRequest.findAll({
      where: { StartupId: startup.id },
    });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.respondToRequest = async (req, res) => {
  try {
    const { status } = req.body;
    const request = await ConnectionRequest.findByPk(req.params.id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    request.status = status;
    await request.save();

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
