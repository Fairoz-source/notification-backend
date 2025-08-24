const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");
const User = require("./User");

const Notification = sequelize.define(
  "Notification",
  {
    type: { type: DataTypes.STRING, allowNull: false },
    content: { type: DataTypes.STRING, allowNull: false },
    status: { type: DataTypes.STRING, defaultValue: "unread" },
    timestamp: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    userId: { type: DataTypes.INTEGER, allowNull: false }, // NOT NULL
  },
  {
    timestamps: false,
  }
);

// Relationship: Delete notifications if user is deleted
Notification.belongsTo(User, { foreignKey: "userId", onDelete: "CASCADE" });

module.exports = Notification;
