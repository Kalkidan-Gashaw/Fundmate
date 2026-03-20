const { Startup, InvestorPreference } = require("../models");

exports.getMatchingStartups = async (investorId) => {
  const preference = await InvestorPreference.findOne({
    where: { UserId: investorId },
  });

  if (!preference) return [];

  return Startup.findAll({
    where: {
      sector: preference.sector,
      fundingStage: preference.fundingStage,
    },
  });
};
