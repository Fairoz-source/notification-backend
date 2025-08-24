const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");
const User = require("./User");

const Event = sequelize.define(
  "Event",
  {
    type: { type: DataTypes.STRING, allowNull: false },
    data: {
      type: DataTypes.TEXT,
      allowNull: true,
      get() {
        const rawValue = this.getDataValue("data");
        return rawValue ? JSON.parse(rawValue) : {};
      },
      set(value) {
        this.setDataValue("data", JSON.stringify(value));
      },
    },
    timestamp: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    sourceUserId: { type: DataTypes.INTEGER, allowNull: false },
    targetUserId: { type: DataTypes.INTEGER, allowNull: false },
  },
  {
    timestamps: false,
  }
);

// Relationships: Delete events if users are deleted
Event.belongsTo(User, { as: "sourceUser", foreignKey: "sourceUserId", onDelete: "CASCADE" });
Event.belongsTo(User, { as: "targetUser", foreignKey: "targetUserId", onDelete: "CASCADE" });

module.exports = Event;
