module.exports = (sequelize, DataTypes) => {
  return sequelize.define("Startup", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    startupName: DataTypes.STRING,
    sector: DataTypes.STRING,
    fundingStage: DataTypes.STRING,
    fundingRequired: DataTypes.FLOAT,
    description: DataTypes.TEXT,
  });
};
