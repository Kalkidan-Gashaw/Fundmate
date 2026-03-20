module.exports = (sequelize, DataTypes) => {
  return sequelize.define("InvestorPreference", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    sector: DataTypes.STRING,
    fundingStage: DataTypes.STRING,
    minInvestment: DataTypes.FLOAT,
    maxInvestment: DataTypes.FLOAT,
  });
};
