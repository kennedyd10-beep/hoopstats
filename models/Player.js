const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Player = sequelize.define("Player", {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  team: {
    type: DataTypes.STRING,
    allowNull: false
  },
  position: {
    type: DataTypes.STRING,
    allowNull: false
  },
  points_per_game: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  rebounds_per_game: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  assists_per_game: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  steals_per_game: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  blocks_per_game: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  field_goal_percentage: {
    type: DataTypes.FLOAT,
    allowNull: false
  }
});

module.exports = Player;
