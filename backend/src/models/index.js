const sequelize = require("../config/database");
const User = require("./user.model")(sequelize, require("sequelize").DataTypes);
const Startup = require("./startup.model")(sequelize, require("sequelize").DataTypes);
const InvestorPreference = require("./investorPreference.model")(sequelize, require("sequelize").DataTypes);
const ConnectionRequest = require("./connectionRequest.model")(sequelize, require("sequelize").DataTypes);

User.hasOne(Startup);
Startup.belongsTo(User);

User.hasOne(InvestorPreference);
InvestorPreference.belongsTo(User);

User.hasMany(ConnectionRequest, { as: "InvestorRequests", foreignKey: "investorId" });
Startup.hasMany(ConnectionRequest);

ConnectionRequest.belongsTo(User, { as: "Investor", foreignKey: "investorId" });
ConnectionRequest.belongsTo(Startup);

module.exports = {
  sequelize,
  User,
  Startup,
  InvestorPreference,
  ConnectionRequest,
};
