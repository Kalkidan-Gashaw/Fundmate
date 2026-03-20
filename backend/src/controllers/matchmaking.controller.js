const matchmakingService = require("../services/matchmaking.service");

exports.getMatches = async (req, res) => {
  try {
    const startups = await matchmakingService.getMatchingStartups(req.user.id);
    res.json(startups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
